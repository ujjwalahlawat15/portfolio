"use client";

import { motion } from "framer-motion";
import { navItems } from "@/lib/data";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-3 z-40 mx-auto w-[95%] max-w-5xl rounded-2xl glass"
    >
      <nav className="flex items-center justify-between px-4 py-3">
        <a href="#top" className="font-semibold tracking-wide">UA.dev</a>
        <ul className="hidden gap-5 text-sm md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-muted-foreground transition hover:text-foreground">{item.label}</a>
            </li>
          ))}
        </ul>
        <Button asChild size="default" variant="outline">
          <a href="#contact">Let&apos;s Talk</a>
        </Button>
      </nav>
    </motion.header>
  );
}
