import { motion, useReducedMotion } from "framer-motion";
import { Heart, Smile, Users, Sparkles } from "lucide-react";
import AmbientOrbs from "@/components/AmbientOrbs";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/motionPresets";

const benefits = [
  {
    icon: Heart,
    stat: "97%",
    label: "Daily wellbeing",
    title: "Calmer days for patients",
    desc: "Soothing palettes, gentle motion and predictable layouts reduce anxiety — so patients focus on what matters.",
  },
  {
    icon: Users,
    stat: "Shared",
    label: "Caregiver stress",
    title: "Lighter load for caregivers",
    desc: "Automated reminders and shared notes mean caregivers stop juggling — and start being present.",
  },
  {
    icon: Smile,
    stat: "Earlier",
    label: "Earlier intervention",
    title: "Better outcomes for families",
    desc: "Early prediction means earlier care plans, more time with loved ones, and the dignity of preparation.",
  },
];

const Benefits = () => {
  const reduced = useReducedMotion();

  return (
    <section id="benefits" className="relative py-28 lg:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/50 to-background" />
      <AmbientOrbs />

      <div className="container relative">
        <div className="grid lg:grid-cols-12 gap-12 items-end mb-16">
          <motion.div {...fadeUp(0, !!reduced)} className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Benefits</span>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.05] tracking-tight text-foreground">
              Improved quality of life,
              <br />
              <span className="text-gradient italic">measured in moments.</span>
            </h2>
          </motion.div>
          <motion.p {...fadeUp(0.1, !!reduced)} className="lg:col-span-5 text-lg text-muted-foreground">
            Cognitive care isn&apos;t only about data. It&apos;s about hours of peace, fewer
            late-night worries, and more good mornings.
          </motion.p>
        </div>

        <motion.div
          variants={reduced ? undefined : staggerContainer}
          initial={reduced ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid md:grid-cols-3 gap-6"
        >
          {benefits.map((b) => (
            <motion.article
              key={b.title}
              variants={reduced ? undefined : staggerItem}
              className="group relative rounded-[2rem] bg-card/95 p-8 shadow-soft hover:shadow-elevated hover:-translate-y-2 transition-all duration-500 border border-border/70 backdrop-blur-sm overflow-hidden"
            >
              <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-center" />
              <div className="absolute -top-16 -right-16 h-44 w-44 rounded-full bg-primary/5 group-hover:bg-primary/10 transition-colors duration-500" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform duration-500 group-hover:scale-105">
                    <b.icon className="h-6 w-6" strokeWidth={2.2} />
                  </span>
                  <Sparkles className="h-4 w-4 text-accent opacity-60 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="mt-8">
                  <div className="font-display text-5xl font-semibold text-gradient leading-none">{b.stat}</div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{b.label}</div>
                </div>
                <h3 className="mt-6 font-display text-2xl font-medium text-foreground">{b.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{b.desc}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Benefits;
