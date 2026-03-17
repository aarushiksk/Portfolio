import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface HelloKittyIntroProps {
  onComplete: () => void;
}

const HelloKittyIntro = ({ onComplete }: HelloKittyIntroProps) => {
  const [phase, setPhase] = useState<"enter" | "wave" | "exit">("enter");

  useEffect(() => {
    const enterTimer = setTimeout(() => setPhase("wave"), 600);
    const waveTimer = setTimeout(() => setPhase("exit"), 2000);
    const exitTimer = setTimeout(() => onComplete(), 2800);

    return () => {
      clearTimeout(enterTimer);
      clearTimeout(waveTimer);
      clearTimeout(exitTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== "exit" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background"
        >
          <div className="flex flex-col items-center gap-6">
            {/* Hello Kitty Character */}
            <motion.div
              initial={{ scale: 0, rotate: -10 }}
              animate={{ 
                scale: phase === "wave" ? 1 : 0.9, 
                rotate: 0 
              }}
              transition={{ 
                type: "spring", 
                stiffness: 200, 
                damping: 15 
              }}
              className="relative"
            >
              {/* Kitty Image */}
              <img
                src="/kitty.png"
                alt="Hello Kitty"
                className="w-44 h-44 object-contain drop-shadow-lg"
              />


            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-center"
            >
              <motion.span
                className="text-4xl md:text-5xl font-display font-bold text-foreground"
                animate={phase === "wave" ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 0.6 }}
              >
                Hello
              </motion.span>
              <motion.span
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, type: "spring", stiffness: 300 }}
                className="inline-block ml-2 text-4xl md:text-5xl"
              >
                👋
              </motion.span>
            </motion.div>

            {/* Loading dots */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex gap-1.5"
            >
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 rounded-full bg-primary"
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    delay: i * 0.15,
                  }}
                />
              ))}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default HelloKittyIntro;