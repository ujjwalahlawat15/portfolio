export function Experience() {
  return (
    <section id="experience" className="container py-14">
      <h3 className="section-title">Experience</h3>
      <div className="mt-8 border-l border-white/20 pl-6">
        <article className="relative rounded-2xl glass p-6">
          <span className="absolute -left-[33px] top-8 h-3 w-3 rounded-full bg-primary" />
          <p className="text-sm text-primary">2025 — Present</p>
          <h4 className="mt-1 text-xl font-semibold">Node.js Backend Developer Intern · TheGoodGameTheory</h4>
          <ul className="mt-4 space-y-2 text-muted-foreground">
            <li>• Engineered 10+ secure REST APIs powering core application workflows.</li>
            <li>• Implemented JWT authentication and role-aware authorization for secure user access.</li>
            <li>• Built an admin panel with CRUD capabilities for 100+ companies.</li>
            <li>• Integrated Multer + AWS S3 uploads and improved overall system reliability by 30–40%.</li>
          </ul>
        </article>
      </div>
    </section>
  );
}
