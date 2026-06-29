import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import AmbientOrbs from "@/components/AmbientOrbs";
import { smoothEase } from "@/lib/motionPresets";

const NeuralBrainScene = lazy(() => import("@/components/NeuralBrainScene"));

const stats = [
  { value: "97%", label: "Prediction accuracy" },
  { value: "12k+", label: "Patients monitored" },
  { value: "Secure", label: "Supabase-backed data" },
];

const Hero = () => {
  const reduced = useReducedMotion();
  const sceneMountRef = useRef<HTMLDivElement>(null);
  const [mount3d, setMount3d] = useState(false);

  useEffect(() => {
    const el = sceneMountRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMount3d(true);
          io.disconnect();
        }
      },
      { rootMargin: "120px", threshold: 0.01 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const enter = (delay: number) =>
    reduced
      ? { initial: false, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.75, delay, ease: smoothEase },
        };

  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden bg-hero">
      <AmbientOrbs />
      <div className="absolute inset-0 mesh-grid" />

      <div className="container relative z-10 pt-32 pb-16 lg:pt-40">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-12rem)]">
          <div className="order-2 lg:order-1">
            <motion.div
              {...enter(0)}
              className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-card/80 px-4 py-2 text-xs font-medium text-primary-glow mb-6 shadow-soft backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-primary animate-pulse" />
              AI-Powered Cognitive Health
            </motion.div>

            <motion.h1
              {...enter(0.08)}
              className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] font-medium leading-[0.95] tracking-tight text-foreground"
            >
              See the mind.
              <br />
              <span className="relative inline-block mt-1">
                <span className="text-gradient italic">Predict the future.</span>
                <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
              </span>
            </motion.h1>

            <motion.p
              {...enter(0.18)}
              className="mt-7 text-lg lg:text-xl text-muted-foreground max-w-xl leading-relaxed"
            >
              CogniPredict blends clinical-grade MRI intelligence with calm, human-first
              workflows — so doctors detect decline earlier and patients feel steady, not overwhelmed.
            </motion.p>

            <motion.div {...enter(0.28)} className="mt-10 flex flex-wrap items-center gap-4">
              <Button variant="hero" size="xl" className="group shadow-glow" asChild>
                <Link to="/signup">
                  Get Started Free
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              {...enter(0.38)}
              className="mt-12 grid grid-cols-3 gap-4 max-w-lg"
            >
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-border/80 bg-card/90 px-3 py-4 backdrop-blur-sm shadow-soft"
                >
                  <div className="text-xl sm:text-2xl font-display font-semibold text-foreground">{s.value}</div>
                  <div className="mt-1 text-[10px] sm:text-xs text-muted-foreground leading-snug">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.15, ease: smoothEase }}
            ref={sceneMountRef}
            className="order-1 lg:order-2 relative h-[400px] sm:h-[500px] lg:h-[600px]"
          >
            <div className="absolute inset-[8%] rounded-full border border-primary/15 ring-pulse" />
            <div className="absolute inset-[14%] rounded-full border border-dashed border-primary-glow/25" />

            <div className="absolute inset-4 rounded-[2rem] border border-border/60 bg-card/40 shadow-elevated backdrop-blur-[2px] overflow-hidden">
              <Suspense
                fallback={
                  <div className="h-full w-full bg-gradient-to-br from-primary/10 via-transparent to-accent/15 animate-pulse" />
                }
              >
                {mount3d ? (
                  <NeuralBrainScene className="absolute inset-0" />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/15 animate-pulse" />
                )}
              </Suspense>
            </div>

            <motion.div
              initial={reduced ? false : { opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="absolute top-8 left-4 sm:left-8 glass rounded-2xl px-4 py-3 shadow-soft"
            >
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Neural activity</div>
              <div className="font-display text-lg text-primary-glow">Stable · 72hz</div>
            </motion.div>
            <motion.div
              initial={reduced ? false : { opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.75, duration: 0.5 }}
              className="absolute bottom-8 right-4 sm:right-8 glass rounded-2xl px-4 py-3 shadow-soft"
            >
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">AI confidence</div>
              <div className="font-display text-lg text-primary">97%</div>
            </motion.div>
          </motion.div>
        </div>

        <motion.a
          href="#features"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute left-1/2 -translate-x-1/2 bottom-6 flex flex-col items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors"
        >
          Scroll to explore
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
};

export default Hero;
