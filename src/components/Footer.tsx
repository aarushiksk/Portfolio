import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full overflow-hidden">
              <img
                src="https://media.licdn.com/dms/image/v2/D5603AQFjIdZ9Z1kCnA/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1722419560810?e=1775088000&v=beta&t=THqMLiLrrM0uPXqh1NkALA71w29kxyWGQlzTRfkySc0"
                alt="Aarushi"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-display font-bold">ML Engineer</span>
          </div>

          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-muted-foreground flex items-center gap-1"
          >
            Made with{" "}
            <Heart
              size={14}
              className="text-primary fill-primary animate-pulse"
            />{" "}
            and a lot of coffee © {new Date().getFullYear()}
          </motion.p>

          {/* Back to top */}
          <a
            href="#"
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;