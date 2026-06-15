"use client";
import { projectsData, projectsNav } from "@/data";
import { useState } from "react";
import Project from "./project";

export default function Projects() {
  const [item, setItem] = useState({ name: "all" });
  const [active, setActive] = useState(0);

  const projects =
    item.name === "all"
      ? projectsData
      : projectsData.filter(
          (project) => project.category.toLowerCase() === item.name,
        );

  // Perbaikan tiping pada event klik
  const handleClick = (e: React.MouseEvent<HTMLLIElement>, index: number) => {
    setItem({ name: e.currentTarget.textContent?.toLowerCase() || "all" });
    setActive(index);
  };

  return (
    <div>
      <nav className="mb-12 max-w-xl mx-auto">
        <ul className="flex flex-col md:flex-row justify-evenly items-center text-white">
          {projectsNav.map((navItem, index) => {
            return (
              <li
                onClick={(e) => handleClick(e, index)}
                className={`${
                  active === index ? "active" : ""
                } cursor-pointer capitalize m-4`}
                key={index}>
                {navItem.name}
              </li>
            );
          })}
        </ul>
      </nav>

      <section className="grid lg:grid-cols-3 gap-y-12 lg:gap-x-8 lg:gap-y-8">
        {projects.map((project) => (
          <Project item={project} key={project.id} />
        ))}
      </section>
    </div>
  );
}
