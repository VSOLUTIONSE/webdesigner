import {
  motion as rawMotion,
  useScroll,
  useTransform,
} from "framer-motion";

// Framer Motion's runtime API is unchanged, but its broad React 19 type
// signature is stricter than the legacy motion elements used by this app.
export const motion = rawMotion as any;
export { useScroll, useTransform };