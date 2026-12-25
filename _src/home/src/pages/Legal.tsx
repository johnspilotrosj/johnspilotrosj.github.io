import type { ReactNode } from 'react';
import Nav from '../ui/Nav';
import Footer from '../ui/Footer';
import Droop from '../ui/Droop';
import { EMAIL, PHONE, PHONE_TEL } from '../contact';

/* Plain-language Privacy and Terms (John, 2026-12-20: "do everything you can" on the council's list).
   Every statement here repeats something the front page, FAQ or price sheet already says, or is a fact
   about how the site is built. If the site ever gets cookies, a different counter or a new form provider, change
   the Privacy page in the same commit. Kept out of search engines like every page but the front page. */

const UPDATED = 'December 20, 2026';
const ADDRESS = 'P.O. Box 876, McCall, ID 83638';

function Shell({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <>
      <Nav />
      <main id="main" className="isolate [--wash:clamp(5rem,10vw,8rem)]">
        <section className="on-forest wash">
          <div className="rise mx-auto max-w-3xl px-5 pb-6 pt-10 md:px-8 lg:pt-14">
            <h1 className="display text-[clamp(2.2rem,5.4vw,3.6rem)]">{title}</h1>
            <p className="mt-4 text-[17px] leading-relaxed text-mute">{lead}</p>
          </div>
          <Droop flip />
        </section>
        <article className="after-wash mx-auto max-w-3xl space-y-8 px-5 pb-20 text-[17px] leading-[1.7] md:px-8">
          {children}
          <p className="border-t border-line pt-6 text-[14.5px] text-mute">Last updated {UPDATED}. Questions: <a href={`mailto:${EMAIL}`} className="underline underline-offset-4">{EMAIL}</a>, or call or text <a href={`tel:${PHONE_TEL}`} className="whitespace-nowrap underline underline-offset-4">{PHONE}</a>. {ADDRESS}.</p>
        </article>
      </main>
      <Footer />
    </>
  );
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-[21px] font-[650] [font-stretch:108%]">{title}</h2>
      <div className="mt-2 space-y-3">{children}</div>
    </section>
  );
}

export function Privacy() {
  return (
    <Shell title="Privacy" lead="What this site collects when you get in touch, and what I do with it. Short version: only what you type into the form, used to answer you.">
      <Part title="What you send me">
        <p>The contact form asks for your name, email and business name. If you add a current website or a message, I get those too. If you got to the form from a service's Inquire button, it also notes which service you asked about. They go by email to me through a form service called Formspree, which handles the submission under its own privacy policy.</p>
        <p>If you book a call, the booking page is run by Google Calendar. It asks for your name, email and phone number, and Google handles that under its own privacy policy. I see the booking and use it only to call you at the time you chose.</p>
      </Part>
      <Part title="How I use it">
        <p>To reply to you, to build the free mockup you asked about, and to send an invoice if you go ahead. I do not sell your details or add you to a mailing list.</p>
      </Part>
      <Part title="Mockups">
        <p>When I make a mockup for a business before it has asked, I build it only from what is already public: hours, services, photos and similar. Tell me to take it down and I will.</p>
      </Part>
      <Part title="Where you came from">
        <p>A link in an email from me can carry a short label, such as <code>?from=your-business</code>, so I know which message you opened. Your browser keeps it for the visit, and it is sent along with the form if you fill one in. It is not a cookie and is not shared with anyone.</p>
      </Part>
      <Part title="Cookies and tracking">
        <p>This site sets no cookies and runs no advertising scripts. It does count visits with GoatCounter, a small privacy-friendly counter. It records which page was opened, roughly what country the visit came from, the kind of device and browser, and which site sent you. It does not use cookies, does not follow you around the web, and does not keep your IP address. Only I can see the numbers, and I use them to see what people read. GoatCounter runs the counting service under its own privacy policy.</p>
        <p>The free concept pages I make for businesses are counted the same way, so I can tell whether the business I made one for has looked at it. Its host, GitHub Pages, may keep ordinary server logs, such as your IP address, as any web host does.</p>
      </Part>
      <Part title="Payments">
        <p>Cards are taken on Stripe's secure checkout page. I never see or store your card number.</p>
      </Part>
      <Part title="Your choices">
        <p>Write to me and I will tell you what I have, correct it, or delete it. If you would rather not hear from me again, say so and I will not email you again.</p>
      </Part>
    </Shell>
  );
}

export function Terms() {
  return (
    <Shell title="Terms" lead="How working together goes, in plain words. It matches what is on the front page.">
      <Part title="The mockup is free">
        <p>I make you a working mockup at no cost and with no obligation. Nothing is due until you have approved the finished site.</p>
      </Part>
      <Part title="The website: $950, one time">
        <p>Up to 5 pages, built for phones first, with a contact form, map and hours, and the search basics (clear page titles and Google-ready business info). You pay by card through Stripe, only after you say the finished site is right. If it still is not for you, you walk away and owe nothing.</p>
      </Part>
      <Part title="You own it">
        <p>Your site and your domain are in your name, not mine, and there is no contract.</p>
      </Part>
      <Part title="After it is live">
        <p>With no monthly fee, you pay only for your domain (about $20 a year) and $20 to $50 when you want a change, depending on size. With the monthly plan, $100 a month or $1,000 a year, I handle hosting and the security certificate, domain renewal, unlimited updates (usually done the same or next business day) and your Google Business Profile. The plan has no contract and you can cancel anytime.</p>
      </Part>
      <Part title="Website Plus: $200 a month">
        <p>The same $950 website, paid the same way, with a bigger plan after it is live: everything in the monthly plan, plus a review QR card and link, professional email, a booking or quote form and a monthly local search report. No contract, and you can cancel anytime.</p>
      </Part>
      <Part title="Get Found: $250 setup, then $50 a month">
        <p>For a business that does not need a website: your Google Business Profile set up or cleaned up, a review QR card and link, and professional email at your business name. No contract, and you can cancel the monthly plan anytime.</p>
      </Part>
      <Part title="Full Presence and add-ons">
        <p>Full Presence (a photo and video day, reels and social media on top of Website Plus) is priced for each business, and you get the price before any work starts. Add-ons are listed with their prices on the front page.</p>
      </Part>
      <Part title="Bigger jobs">
        <p>Online stores, ordering, booking, extra locations and custom features are priced per project. You get the price before any work starts.</p>
      </Part>
      <Part title="No ranking promises">
        <p>Every site comes with the basics Google looks for. I do not promise a ranking, because no one honestly can.</p>
      </Part>
    </Shell>
  );
}
