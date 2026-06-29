import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { fadeUp } from "@/lib/motionPresets";

const CTA = () => {
  const reduced = useReducedMotion();

  return (
    <section id="about" className="relative py-28 lg:py-36 overflow-hidden">
      <div className="container">
        <motion.div
          {...fadeUp(0, !!reduced)}
          className="relative overflow-hidden rounded-[2.5rem] bg-gradient-primary p-10 sm:p-16 lg:p-20 shadow-elevated"
        >
          <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-white/20 blur-3xl animate-float" />
          <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-accent/25 blur-3xl animate-float [animation-delay:2s]" />
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "28px 28px",
            }}
          />

          <div className="relative grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 text-foreground">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-medium backdrop-blur-md border border-white/20">
                <Sparkles className="h-3.5 w-3.5" />
                Join the early-access programme
              </div>
              <h2 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.05] tracking-tight">
                Care that thinks
                <br />
                <span className="italic">ahead of time.</span>
              </h2>
              <p className="mt-6 text-lg text-foreground/90 max-w-xl">
                Be among the first clinics and families to experience cognitive care reimagined.
                Free for the first 90 days.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <Button
                asChild
                variant="glass"
                size="xl"
                className="w-full justify-between text-foreground group hover:scale-[1.02] transition-transform duration-300 border border-white/15 bg-black/25"
              >
                <Link to="/signup">
                  Sign up as Doctor
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button
                asChild
                variant="glass"
                size="xl"
                className="w-full justify-between text-foreground group hover:scale-[1.02] transition-transform duration-300 border border-white/15 bg-black/25"
              >
                <Link to="/signup">
                  Sign up as Patient
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <p className="text-center text-xs text-foreground/80 mt-2">
                Already with us?{" "}
                <Link className="underline underline-offset-4 hover:text-white transition-colors" to="/login">
                  Login here
                </Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
