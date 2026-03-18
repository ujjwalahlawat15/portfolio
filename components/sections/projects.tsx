"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { projects } from "@/lib/data";
import { Button } from "@/components/ui/button";

const filters = ["All", "SaaS", "Backend"] as const;

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");

  const filtered = useMemo(
    () => projects.filter((p) => activeFilter === "All" || p.type === activeFilter),
    [activeFilter]
  );

  return (
    <section id="projects" className="container py-14">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="section-title">Projects</h3>
        <div className="flex gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              className={`rounded-lg px-3 py-1.5 text-sm ${
                activeFilter === filter ? "bg-primary text-primary-foreground" : "glass"
              }`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {filtered.map((project, i) => (
          <motion.article
            key={project.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className={`rounded-3xl p-6 ${project.featured ? "glass ring-1 ring-primary/50" : "glass"}`}
          >
            <div className="flex items-center justify-between">
              <h4 className="text-2xl font-semibold">{project.name}</h4>
              {project.featured && <span className="rounded-full bg-primary/20 px-3 py-1 text-xs">Flagship</span>}
            </div>
            <p className="mt-3 text-muted-foreground">{project.description}</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {project.features.map((f) => (
                <li key={f}>• {f}</li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="rounded-full border border-white/15 px-3 py-1 text-xs">
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-6 flex gap-2">
              <Button asChild variant="outline"><a href={project.demo}><ExternalLink className="mr-1 h-4 w-4" />Live Demo</a></Button>
              <Button asChild variant="ghost"><a href={project.github}><Github className="mr-1 h-4 w-4" />GitHub</a></Button>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
