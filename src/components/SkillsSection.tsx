import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  Brain, 
  Database, 
  Code2, 
  Cloud, 
  LineChart, 
  Cpu,
  Layers,
  Zap
} from "lucide-react";

const skills = [
  {
    category: "Machine Learning",
    icon: Brain,
    color: "bg-primary/10 text-primary",
    items: ["PyTorch", "TensorFlow", "Scikit-learn", "Keras", "Transformers"],
  },
  {
    category: "LLMs & NLP",
    icon: Layers,
    color: "bg-secondary text-secondary-foreground",
    items: ["Embeddings", "LangChain", "RAG", "BERT", "DSPy"],
  },
  {
    category: "Data Engineering",
    icon: Database,
    color: "bg-accent/20 text-accent",
    items: ["Apache Spark", "Airflow", "SQL", "MongoDB"],
  },
  {
    category: "Computer Vision",
    icon: Cpu,
    color: "bg-primary/10 text-primary",
    items: ["OpenCV", "YOLO", "ResNet", "Image Segmentation", "OCR"],
  },
  {
    category: "Programming",
    icon: Code2,
    color: "bg-secondary text-secondary-foreground",
    items: ["Python", "SQL", "Java"],
  },
  {
    category: "MLOps & Cloud",
    icon: Cloud,
    color: "bg-accent/20 text-accent",
    items: ["AWS SageMaker", "Azure OpenAI", "Docker", "Linux", "MLflow", "DVC"],
  },
  {
    category: "Analytics",
    icon: LineChart,
    color: "bg-primary/10 text-primary",
    items: ["Pandas", "NumPy", "Matplotlib", "Plotly", "Weights & Biases"],
  },
  {
    category: "Fast Prototyping",
    icon: Zap,
    color: "bg-secondary text-secondary-foreground",
    items: ["Streamlit", "Gradio", "FastAPI", "Flask", "React"],
  },
];

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 md:py-32 bg-muted/30" ref={ref}>
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Skills & Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 mb-6">
            My <span className="text-gradient">tech stack</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A carefully curated toolkit for building production-ready ML systems
            that scale and perform.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="h-full p-6 rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-card transition-all duration-300 hover:-translate-y-1">
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl ${skill.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <skill.icon className="w-6 h-6" />
                </div>

                {/* Category */}
                <h3 className="text-lg font-display font-bold mb-3">
                  {skill.category}
                </h3>

                {/* Skills list */}
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 text-sm rounded-full bg-muted text-muted-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;