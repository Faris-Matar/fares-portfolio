import { motion, MotionConfig } from "framer-motion";
import FadeIn from "@/components/motion/FadeIn";
import RevealText from "@/components/motion/RevealText";
import TagPill from "@/components/ui/TagPill";
import { ease } from "@/utils/motion";

const BLOCKS = [
  {
    title: "Own it end to end",
    text: "I plan, build, test, deploy and demo. One project connected three live systems so every customer text runs through one place. I rolled it out in stages, with a check and a way back at every step.",
  },
  {
    title: "Find the real problem",
    text: "The problem people describe is often not the one that needs fixing. I listen on client calls, investigate and trace it to the root cause before I build. In one dry run, a daily check flagged 181 items for people to review. I fixed what was causing them and got it down to 13 before launch.",
  },
  {
    title: "Build agents people can trust",
    text: "I work as part of a team that builds and runs AI agents for businesses in different industries. I roll out new agents, improve existing ones and keep shipping features to them.",
  },
  {
    title: "Work directly with clients",
    text: "I join client calls, demo working software and turn feedback into the next version. I explain technical choices in plain language, so people know what the agent does, what it will not do and when a person needs to step in.",
  },
];

const TAGS = [
  "Claude Code",
  "MCP",
  "Python",
  "TypeScript",
  "Docker",
  "Terraform",
  "Google Cloud",
  "OpenFGA",
  "OpenTelemetry",
  "PostHog",
];

export default function Experience() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="experience" className="relative py-[120px] overflow-hidden">
        <span className="section-bg-text" aria-hidden>
          Experience
        </span>
        <div className="container-edge relative z-[1]">
          <FadeIn>
            <p className="eyebrow mb-6">Experience</p>
          </FadeIn>
          <RevealText
            as="h2"
            text="What I am building now."
            className="font-display font-bold text-text-primary text-display-md"
          />

          <FadeIn delay={0.1} className="mt-12">
            <h3 className="font-display font-bold text-[22px] leading-tight text-text-primary">
              Junior Software Engineer (AI Agents)
            </h3>
            <p className="mt-3 font-mono uppercase text-xs text-text-muted">
              <span className="text-primary">Carpe Lab</span>
              <span aria-hidden className="mx-3">
                /
              </span>
              Oct 2026 to Present
            </p>
            <p
              className="mt-6 font-sans text-text-muted max-w-3xl"
              style={{ fontSize: 17, lineHeight: 1.9 }}
            >
              I build AI agents, and the software around them, for real
              businesses. I own the work from the first client conversation
              through to production.
            </p>
          </FadeIn>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-7">
            {BLOCKS.map((block, i) => (
              <ExperienceBlock key={block.title} block={block} index={i} />
            ))}
          </div>

          <FadeIn className="mt-12">
            <h3 className="font-display font-medium text-text-primary text-xl">
              How I work
            </h3>
            <p
              className="mt-4 font-sans text-text-muted max-w-3xl"
              style={{
                fontSize: 17,
                lineHeight: 1.9,
                borderLeft: "2px solid rgba(255, 107, 43, 0.4)",
                paddingLeft: 20,
              }}
            >
              I understand the problem first and agree the plan, then build with
              AI coding agents. Everything is tested end to end and independently
              reviewed before I ask for sign-off.
            </p>
          </FadeIn>

          <FadeIn className="mt-10">
            <div className="flex flex-wrap gap-2">
              {TAGS.map((t) => (
                <TagPill key={t}>{t}</TagPill>
              ))}
            </div>
            <p className="mt-6 font-sans text-text-muted text-[13px]">
              Client details are left out on purpose.
            </p>
          </FadeIn>
        </div>
      </section>
    </MotionConfig>
  );
}

function ExperienceBlock({ block, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.6, ease: ease.primary, delay: index * 0.06 }}
      className="rounded-lg p-7 border border-primary/10 hover:border-primary/30 transition-colors duration-300"
      style={{
        background: "linear-gradient(135deg, #0A1628 0%, #081220 100%)",
      }}
    >
      <h3 className="font-display font-medium text-text-primary text-xl mb-4 flex items-center">
        <span
          aria-hidden
          className="inline-block shrink-0 w-1.5 h-1.5 rounded-full bg-primary mr-2.5"
        />
        {block.title}
      </h3>
      <p
        className="font-sans"
        style={{ fontSize: 16, lineHeight: 1.8, color: "#8899AA" }}
      >
        {block.text}
      </p>
    </motion.div>
  );
}
