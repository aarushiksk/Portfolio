import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, ArrowUpRight } from "lucide-react";

const blogs = [
  {
    title: "Building Scalable LLM Applications with RAG",
    excerpt: "A deep dive into retrieval-augmented generation patterns for production systems, covering vector databases, chunking strategies, and evaluation metrics.",
    date: "Dec 2024",
    readTime: "8 min read",
    tags: ["LLMs", "RAG", "Production"],
    featured: true,
  },
  {
    title: "Fine-tuning Vision Models for Medical Imaging",
    excerpt: "How we achieved 94% accuracy on rare disease detection using transfer learning and careful data augmentation techniques.",
    date: "Nov 2024",
    readTime: "12 min read",
    tags: ["Computer Vision", "Healthcare", "PyTorch"],
    featured: false,
  },
  {
    title: "The Art of Feature Engineering in 2024",
    excerpt: "Why feature engineering still matters in the age of deep learning, and modern techniques that blend classical ML with neural approaches.",
    date: "Oct 2024",
    readTime: "6 min read",
    tags: ["ML Fundamentals", "Data Science"],
    featured: false,
  },
  {
    title: "Deploying ML Models at Scale with Kubernetes",
    excerpt: "Lessons learned from serving 10M+ predictions per day: model versioning, A/B testing, and graceful rollbacks.",
    date: "Sep 2024",
    readTime: "10 min read",
    tags: ["MLOps", "Kubernetes", "Infrastructure"],
    featured: false,
  },
];

const BlogsSection = () => {
  return (
    <section id="blogs" className="py-20 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Blogs & Experiments
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Thoughts on ML, tutorials, and lessons learned from building AI systems
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {blogs.map((blog, index) => (
            <motion.div
              key={blog.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className={`group cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1 h-full ${blog.featured ? 'border-primary/30 bg-gradient-to-br from-primary/5 to-accent/5' : 'bg-card/50'}`}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors leading-tight">
                      {blog.title}
                    </h3>
                    <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 flex-shrink-0" />
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {blog.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {blog.readTime}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {blog.excerpt}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {blog.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="text-xs bg-secondary/80 hover:bg-primary/20 transition-colors"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <button className="text-primary hover:text-primary/80 font-medium transition-colors inline-flex items-center gap-2 group">
            View all posts
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogsSection;
