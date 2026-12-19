/* Open house sign-in: the offline queue and the email payload.
   Kept in its own file so it can be tested (_src/home/scripts/signin-queue.test.ts).

   Never lose a lead: a sign-in that cannot be sent is kept on the device and
   sent later. Rules:
   - A row the server rejects outright (4xx other than 408/429) can never
     succeed, so it is dropped instead of blocking everything behind it.
   - Anything else (offline, 5xx, rate limit) stops the run and keeps that row
     and every row after it for next time.
   - Rows added while a send is running are never overwritten: only the rows
     that were actually sent are removed. */
(function (root) {
  function isRejected(status) {
    return status >= 400 && status < 500 && status !== 408 && status !== 429;
  }

  function id() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  /* Formspree checks fields named email/_replyto, so the guest's address goes
     in guest_email as typed, and becomes the reply-to only when it looks real. */
  function toMail(row) {
    var mail = {};
    for (var k in row) {
      if (k === '_qid' || k === 'email') continue;
      if (row[k] === null || row[k] === undefined || row[k] === '') continue;
      mail[k] = row[k];
    }
    if (row.email) {
      mail.guest_email = row.email;
      if (/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(row.email)) mail._replyto = row.email;
    }
    mail._subject = 'Open house sign-in: ' + row.name + (row.property ? ' (' + row.property + ')' : '');
    return mail;
  }

  function makeQueue(opts) {
    var storage = opts.storage, key = opts.key, send = opts.send;
    var onChange = opts.onChange || function () {};
    var flushing = null;

    function read() {
      try { return JSON.parse(storage.getItem(key) || '[]'); } catch (e) { return []; }
    }
    function write(q) {
      try { storage.setItem(key, JSON.stringify(q)); } catch (e) {}
    }
    function add(row) {
      if (!row._qid) row._qid = id();
      var q = read();
      q.push(row);
      if (q.length > 300) q = q.slice(-300); /* a runaway queue helps nobody */
      write(q);
      onChange();
    }
    function flush() {
      if (flushing) return flushing;
      var q = read();
      var stamped = false;
      q.forEach(function (r) { if (!r._qid) { r._qid = id(); stamped = true; } });
      if (stamped) write(q);
      if (!q.length) { onChange(); return Promise.resolve(); }
      var sent = {};
      function next(i) {
        if (i >= q.length) return Promise.resolve();
        return send(q[i]).then(function (res) {
          if (res.ok || isRejected(res.status)) { sent[q[i]._qid] = true; return next(i + 1); }
        }, function () { /* treat a throw like being offline */ });
      }
      flushing = next(0).then(function () {
        write(read().filter(function (r) { return !sent[r._qid]; }));
        flushing = null;
        onChange();
      });
      return flushing;
    }
    return { add: add, flush: flush, read: read };
  }

  root.SpiloSignin = { makeQueue: makeQueue, toMail: toMail, isRejected: isRejected };
})(window);
