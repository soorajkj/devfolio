import React from "react";
import FrictionScroll from "./FrictionScroll";
import Time from "./Time";
import OpenToWork from "./OpenToWork";
import TextReveal from "./TextReveal";

export default function page() {
  return (
    <FrictionScroll>
      <section className="sticky top-0 flex size-full min-h-screen overflow-hidden p-14">
        <div className="abstracts relative flex flex-1 flex-col items-center justify-center overflow-hidden rounded-sm">
          <div className="relative flex flex-1 flex-col items-center justify-center gap-6">
            <h1 className="font-family-bebas-neue max-w-3xl text-center text-7xl font-medium text-white uppercase">
              I Build Thing for the Web
            </h1>
            <p className="mx-auto w-full max-w-xl text-center text-xl text-neutral-200">
              Frontend Developer at Picominds, specializing in crafting
              high-quality, user-focused web applications. I build scalable,
              accessible, and performant interfaces that align with business
              goals while delivering exceptional user
            </p>
          </div>
          <div className="flex w-full max-w-6xl items-center justify-between py-8">
            <Time />
            <OpenToWork />
          </div>
        </div>
      </section>
      <section className="relative flex size-full min-h-screen overflow-hidden bg-neutral-950 p-14">
        <div className="flex flex-1 flex-col items-center justify-center">
          <TextReveal
            paragraph="Frontend Developer at Picominds, specializing in crafting
            high-quality, user-focused web applications. I build scalable,
            accessible, and performant interfaces that align with business goals
            while delivering exceptional user experiences."
          ></TextReveal>
        </div>
      </section>
    </FrictionScroll>
  );
}
