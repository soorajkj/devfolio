import { PROJECTS } from "@/data/projects";
import { classNames } from "@/utils/classNames";
import { Link } from "lucide-react";
import React, { ComponentProps } from "react";
import { tv, VariantProps } from "tailwind-variants";

interface ProjectProps
  extends ComponentProps<"div">,
    VariantProps<typeof projectStyles> {
  project: (typeof PROJECTS)[number];
}

export default function Project({ project, className }: ProjectProps) {
  return (
    <div className={classNames(projectStyles({ className }))}>
      <div className="flex size-full flex-col p-6">
        {project.live ? (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-3 flex items-center gap-2 hover:underline [&_svg]:size-4"
          >
            <h3 className="text-base font-medium text-white">{project.name}</h3>
            <Link />
          </a>
        ) : (
          <div className="mb-3 flex items-center gap-2">
            <h3 className="text-base font-medium text-white">{project.name}</h3>
          </div>
        )}
        <p className="text-sm">{project.description}</p>
        <div className="mt-auto">
          <p className="text-xs">{project.techs.join(" | ")}</p>
        </div>
      </div>
    </div>
  );
}

const projectStyles = tv({
  base: ["min-h-96 border border-dashed border-zinc-800 bg-zinc-900/80"],
  variants: {},
});
