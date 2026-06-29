import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Cloud, Database, Brain, Package, Layers } from "lucide-react";
import AmbientOrbs from "@/components/AmbientOrbs";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/motionPresets";

const stack = [
  { icon: Cpu, title: "AI & Machine Learning", desc: "TensorFlow models for MRI-based cognitive stage classification.", tag: "Core" },
  { icon: Cloud, title: "Railway + Vercel", desc: "ML API on Railway, React frontend on Vercel — fast deploys for demos and production.", tag: "Scale" },
  {
    icon: Database,
    title: "Supabase platform",
    desc: "Auth, Postgres, Row Level Security, and realtime updates for profiles, roles, and clinical data.",
    tag: "Backend",
  },
  {
    icon: Brain,
    title: "MRI in CogniPredict",
    desc: "Doctors upload MRI slices in-portal and receive graded predictions alongside appointments and records.",
    tag: "Product",
  },
  {
    icon: Package,
    title: "Dockerfile for the ML API",
    desc: "FastAPI + TensorFlow containerised for consistent deploys locally or on Railway.",
    tag: "DevOps",
  },
  { icon: Layers, title: "Privacy by Design", desc: "Role-based access, encrypted transport, and patient-first data handling.", tag: "Ethical" },
];

const Technology = () => {
  const reduced = useReducedMotion();

  return (
    <section id="technology" className="relative py-28 lg:py-36 bg-deep text-foreground overflow-hidden">
      <AmbientOrbs variant="dark" />
      <div className="absolute inset-0 mesh-grid-dark opacity-80" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[480px] w-[900px] rounded-full bg-primary-glow/15 blur-3xl" />

      <div className="container relative">
        <motion.div {...fadeUp(0, !!reduced)} className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-primary-glow">Technology stack</span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.05] tracking-tight text-foreground">
            Engineered for <span className="text-primary-glow italic">trust.</span>
            <br />
            Crafted for <span className="italic">care.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
            A modern architecture built on clinical accuracy, patient privacy, and human-first design.
          </p>
        </motion.div>

        <motion.div
          variants={reduced ? undefined : staggerContainer}
          initial={reduced ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {stack.map((s) => (
            <motion.div
              key={s.title}
              variants={reduced ? undefined : staggerItem}
              className="group card-shine relative rounded-[1.75rem] glass-dark p-7 hover:bg-white/[0.04] hover:-translate-y-1.5 transition-all duration-500 border border-border/50"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-primary shadow-glow transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105">
                  <s.icon className="h-6 w-6 text-primary-foreground" strokeWidth={2.2} />
                </span>
                <span className="text-[10px] uppercase tracking-wider text-primary-glow/90 px-2.5 py-1 rounded-full border border-primary-glow/25 bg-primary-glow/5">
                  {s.tag}
                </span>
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Technology;
