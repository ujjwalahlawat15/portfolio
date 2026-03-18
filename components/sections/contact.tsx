import { Github, Linkedin } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="container py-14">
      <div className="glass rounded-3xl p-8">
        <h3 className="section-title">Let&apos;s Build Something Impactful</h3>
        <form className="mt-6 grid gap-3 md:grid-cols-2">
          <input className="rounded-xl border border-white/20 bg-white/5 p-3" placeholder="Your name" />
          <input type="email" className="rounded-xl border border-white/20 bg-white/5 p-3" placeholder="Your email" />
          <textarea className="min-h-28 rounded-xl border border-white/20 bg-white/5 p-3 md:col-span-2" placeholder="Tell me about your project or role..." />
          <button className="rounded-xl bg-primary px-6 py-3 font-medium text-primary-foreground md:col-span-2">Send Message</button>
        </form>
        <div className="mt-6 flex gap-3">
          <a className="glass rounded-xl p-3" href="https://github.com"><Github /></a>
          <a className="glass rounded-xl p-3" href="https://linkedin.com"><Linkedin /></a>
          <a className="glass rounded-xl p-3" href="https://leetcode.com">LC</a>
        </div>
      </div>
    </section>
  );
}
