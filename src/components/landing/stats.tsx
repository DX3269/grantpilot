import { useEffect, useRef, useState } from "react";

function useCountUp(target: number, duration = 1600) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (t: number) => {
            const p = Math.min((t - start) / duration, 1);
            setVal(Math.floor(target * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [target, duration]);
  return { val, ref };
}

function Stat({ value, suffix, label, prefix = "" }: { value: number; suffix?: string; prefix?: string; label: string }) {
  const { val, ref } = useCountUp(value);
  return (
    <div ref={ref} className="text-center">
      <div className="gradient-text font-display text-4xl font-bold tracking-tight md:text-5xl">
        {prefix}{val.toLocaleString()}{suffix}
      </div>
      <div className="mt-2 text-sm text-muted-foreground">{label}</div>
    </div>
  );
}

export function Stats() {
  return (
    <section id="stats" className="scroll-mt-24 border-y border-border bg-card/30 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            Our impact
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-4xl">
            Trusted by innovators <span className="gradient-text">worldwide</span>
          </h2>
          <p className="mt-3 text-muted-foreground">
            Real numbers from the organizations winning funding with GrantPilot.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-10 md:grid-cols-4">
          <Stat value={100000} suffix="+" label="Funding opportunities" />
          <Stat value={70} suffix="+" label="Countries covered" />
          <Stat prefix="$" value={15} suffix="B+" label="Funding tracked" />
          <Stat value={15000} suffix="+" label="Organizations served" />
        </div>
      </div>
    </section>
  );
}
