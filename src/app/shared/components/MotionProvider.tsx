"use client";

import { ReactNode } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";

/** Loads only the animation features the site uses, and honours the visitor's reduced-motion setting. */
const MotionProvider = ({ children }: Readonly<{ children: ReactNode }>) => (
  <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">{children}</MotionConfig>
  </LazyMotion>
);

export default MotionProvider;
