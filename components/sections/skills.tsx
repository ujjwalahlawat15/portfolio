"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";

export function Skills() {
  return (
    <section id="skills" className="container py-14">
      <h3 className="section-title">Core Skills</h3>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {Object.entries(skills).map(([group, items], index) => (
          <motion.article
            key={group}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            className="glass rounded-2xl p-6"
          >
            <h4 className="text-lg font-semibold">{group}</h4>
            <div className="mt-4 flex flex-wrap gap-2">
              {items.map((item) => (
                <span key={item} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm">
                  {item}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
