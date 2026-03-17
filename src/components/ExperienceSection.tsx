import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap } from "lucide-react";

const experiences = [
  {
    type: "work",
    title: "AI Engineer",
    company: "Meril Life Sciences (Nuvo AI)",
    period: "Sept 2025 - Present",
    description:
      "Built HeathJini a HIPAA-compliant medical AI system with citation-backed responses from trusted sources (PubMed, CDC) enabling safe clinical decision support and real-time access to patient medical history.",
    highlights: ["Team Lead", "LLM Systems", "RAG Architecture"],
  },
  {
    type: "work",
    title: "AI/ML Intern",
    company: "Freight Tiger",
    period: "Jan 2025 - July 2025",
    description:
      "Collaborated with Platform and Journey Management teams to streamline data collection processes and ensure high-quality dataset curation. Utilized PySpark and Databricks to perform efficient querying and in-depth data analysis across large-scale datasets.",
    highlights: ["PySpark", "Databricks", "Data Curation"],
  },
  {
    type: "work",
    title: "Data Scientist",
    company: "Ernst & Young",
    period: "March 2024 - May 2024",
    description:
      "RAG Systems: Engineered a comprehensive RAG System to streamline and efficiently manage extensive client documents decreasing response retrieval time by 20%. Dashboarding of client data: Utilized Python to design and implement dashboards for visualizing and analyzing client data, enhancing data-driven decision-making.",
    highlights: ["RAG Systems", "Dashboarding", "Data Curation"],
  },
  {
    type: "education",
    title: "Bachelor of Technology - Computer Science(AI/ML) ",
    company: "Babu Banarasi Das Institute of Technology and Management ",
    period: "2021 - 2025",
    description:
      "Focus on Machine Learning and AI. Thesis on efficient transformer architectures for edge deployment.",
    highlights: ["ML Focus", "8.66 GPA"],
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 md:py-32 bg-muted/30" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 mb-6">
            Experience & <span className="text-gradient">Education</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A path driven by curiosity and impact.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border" />

            {experiences.map((exp, index) => (
              <motion.div
                key={`${exp.company}-${exp.period}`}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative pl-20 pb-12 last:pb-0"
              >
                {/* Icon */}
                <div
                  className={`absolute left-4 w-8 h-8 rounded-full flex items-center justify-center ${
                    exp.type === "work"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground"
                  }`}
                >
                  {exp.type === "work" ? (
                    <Briefcase size={16} />
                  ) : (
                    <GraduationCap size={16} />
                  )}
                </div>

                {/* Content */}
                <div className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-card transition-all duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <h3 className="text-lg font-display font-bold">
                      {exp.title}
                    </h3>
                    <span className="text-sm text-muted-foreground font-medium">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-primary font-semibold mb-3">{exp.company}</p>
                  <p className="text-muted-foreground mb-4">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="px-3 py-1 text-xs rounded-full bg-muted text-muted-foreground font-medium"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;