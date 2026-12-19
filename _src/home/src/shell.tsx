import { StrictMode, type ReactNode } from 'react';
import { MotionConfig } from 'motion/react';

/** The wrapper every page is drawn inside; reduced-motion users get no movement.
 *  Shared by the browser (mount.tsx) and the build-time render of the front page
 *  (entry-server.tsx), so both produce the same markup. */
export function shell(page: ReactNode) {
  return (
    <StrictMode>
      <MotionConfig reducedMotion="user">{page}</MotionConfig>
    </StrictMode>
  );
}
