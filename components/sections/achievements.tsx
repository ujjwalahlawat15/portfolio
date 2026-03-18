import { Trophy, Code2 } from "lucide-react";

export function Achievements() {
  return (
    <section className="container py-14">
      <h3 className="section-title">Achievements</h3>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="glass rounded-2xl p-6">
          <Code2 className="h-6 w-6 text-primary" />
          <p className="mt-3 text-3xl font-semibold">500+</p>
          <p className="text-muted-foreground">DSA problems solved</p>
        </div>
        <div className="glass rounded-2xl p-6">
          <Trophy className="h-6 w-6 text-primary" />
          <p className="mt-3 text-3xl font-semibold">1618</p>
          <p className="text-muted-foreground">LeetCode rating</p>
        </div>
      </div>
    </section>
  );
}
