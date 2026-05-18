"use client";

import { Fragment, PropsWithChildren, useEffect } from "react";
import Lenis from "lenis";

type FrictionScrollProps = PropsWithChildren;

export default function FrictionScroll({ children }: FrictionScrollProps) {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.05,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return <Fragment>{children}</Fragment>;
}
