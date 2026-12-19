import { StrictMode, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'motion/react';
import '@fontsource-variable/archivo/standard.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import './index.css';

/** Every page boots the same way; reduced-motion users get no movement. */
export function mount(page: ReactNode) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <MotionConfig reducedMotion="user">{page}</MotionConfig>
    </StrictMode>,
  );
}
