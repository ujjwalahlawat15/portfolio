"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="top" className="container pt-24 pb-20">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-3xl p-8 md:p-12">
        <p className="mb-3 text-sm uppercase tracking-[0.2em] text-primary">Available for remote roles</p>
        <h1 className="text-4xl font-bold leading-tight md:text-6xl">Ujjwal Ahlawat</h1>
        <h2 className="mt-2 text-xl text-muted-foreground md:text-2xl">Full Stack Developer (MERN + PERN)</h2>
        <p className="mt-6 max-w-2xl text-base text-muted-foreground md:text-lg">
          I architect high-performance backend systems and AI-powered full-stack products that ship fast,
          scale cleanly, and solve real business problems.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg"><a href="#projects">View Projects</a></Button>
          <Button asChild size="lg" variant="outline"><a href="/resume.pdf">Download Resume</a></Button>
          <Button asChild size="lg" variant="ghost"><a href="#contact">Contact Me</a></Button>
        </div>
      </motion.div>
    </section>
  );
}
