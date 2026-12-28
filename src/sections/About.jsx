import FadeIn from "@/components/motion/FadeIn";
import RevealText from "@/components/motion/RevealText";
import StatCard from "@/components/ui/StatCard";
import Button from "@/components/ui/Button";

const STATS = [
  { figure: "1st", label: "First Class Honours, Top of My Batch" },
  { figure: "Prize", label: "Course Director's Prize for Excellence" },
  { figure: "Full Stack", label: "From Microcontrollers to AI Agents" },
  { figure: "Always On", label: "The AI Guy in Every Room" },
];

const COPY = [
  "I am a builder at heart. I studied Electrical and Electronic Engineering at Coventry University and graduated with First Class Honours, top of my batch, with the Course Director's Prize for Excellence. The approach behind it was simple: understand the whole system, find the real cause, and test the fix until it holds.",
  "I build AI agents the same way. Firmware and agents have more in common than people think. Both act on the real world, so both need clear limits, safe failure and proper testing. That foundation helped me pick up a new stack quickly at Carpe Lab and own projects through to production within my first three months.",
  "I hold my work to a high standard and take full ownership of what I build. I am always testing the latest models and tools, and people come to me when they want to know what is actually worth using. The goal is simple: to become one of the best engineers in the room.",
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-[120px] md:py-[140px]"
    >
      <div className="container-edge relative z-[1]">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-16">
          {/* Left, 3/5 */}
          <div className="md:col-span-3">
            <FadeIn>
              <span className="accent-bar mb-6 block" aria-hidden />
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="eyebrow mb-6">About</p>
            </FadeIn>
            <RevealText
              as="h2"
              lines={[
                "Building things that work in",
                "the real world, not just on paper.",
              ]}
              className="font-display font-bold text-text-primary text-display-md"
              stagger={0.1}
            />
            <div className="mt-10 space-y-6">
              {COPY.map((para, i) => (
                <FadeIn key={i} delay={0.15 * i}>
                  <p
                    className="font-sans text-text-muted"
                    style={{
                      fontSize: 17,
                      lineHeight: 1.9,
                      ...(i === 1
                        ? {
                            borderLeft: "2px solid rgba(255, 107, 43, 0.4)",
                            paddingLeft: 20,
                          }
                        : {}),
                    }}
                  >
                    {para}
                  </p>
                </FadeIn>
              ))}
            </div>
            <FadeIn delay={0.5} className="mt-10">
              <Button
                variant="outline-primary"
                href="/cv/Fares_Matar_CV_Master.pdf"
                target="_blank"
                download
              >
                Download CV
              </Button>
            </FadeIn>
          </div>

          {/* Right, 2/5 stat grid */}
          <div className="md:col-span-2">
            <div className="grid grid-cols-2 gap-4 md:gap-5" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
              {STATS.map((s, i) => (
                <StatCard key={s.label} index={i} figure={s.figure} label={s.label} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
