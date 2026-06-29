import { motion, useReducedMotion } from "framer-motion";
import { Brain, Activity, Calendar, MessagesSquare, FileScan, Shield } from "lucide-react";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/motionPresets";

const features = [
  {
    icon: Brain,
    title: "MRI Cognitive Prediction",
    desc: "Upload MRI slices in the doctor portal and get graded dementia-stage predictions in seconds.",
    accent: "from-primary to-primary-glow",
    wide: true,
  },
  {
    icon: FileScan,
    title: "Smart Medical Records",
    desc: "Unified patient timeline — scans, notes, prescriptions and history in one calm interface.",
    accent: "from-accent to-primary-glow",
  },
  {
    icon: Calendar,
    title: "Effortless Appointments",
    desc: "Patients pick a doctor and time. Doctors triage requests with a single click.",
    accent: "from-primary-glow to-primary",
  },
  {
    icon: MessagesSquare,
    title: "Always-on Chat Assistant",
    desc: "An empathetic AI companion answers patient questions and escalates when needed.",
    accent: "from-primary to-accent",
  },
  {
    icon: Activity,
    title: "Medication Reminders",
    desc: "Gentle, personalised nudges so caregivers and patients never miss a dose.",
    accent: "from-accent to-primary",
  },
  {
    icon: Shield,
    title: "Supabase Security",
    desc: "Auth, row-level security, and encrypted transport keep clinical data protected.",
    accent: "from-primary-deep to-primary",
  },
];

const Features = () => {
  const reduced = useReducedMotion();

  return (
    <section id="features" className="relative py-28 lg:py-36 bg-background overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent" />

      <div className="container">
        <motion.div {...fadeUp(0, !!reduced)} className="max-w-3xl">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            Key features
          </span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.05] tracking-tight text-foreground">
            Built for clinicians.
            <br />
            <span className="text-gradient italic">Designed for calm.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
            Every screen is tuned to lower cognitive load — for the people who care,
            and the people they care for.
          </p>
        </motion.div>

        <motion.div
          variants={reduced ? undefined : staggerContainer}
          initial={reduced ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              variants={reduced ? undefined : staggerItem}
              className={`group card-shine relative rounded-[1.75rem] bg-card/95 p-7 shadow-soft hover:shadow-elevated hover:-translate-y-1.5 transition-all duration-500 border border-border/60 backdrop-blur-sm ${
                f.wide ? "sm:col-span-2 lg:col-span-1 lg:row-span-1" : ""
              }`}
              style={{ transitionDelay: reduced ? "0ms" : `${i * 30}ms` }}
            >
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${f.accent} shadow-glow transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}
              >
                <f.icon className="h-6 w-6 text-primary-foreground" strokeWidth={2.2} />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-foreground">{f.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              <div className="absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-primary/0 group-hover:ring-primary/15 transition-all pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
