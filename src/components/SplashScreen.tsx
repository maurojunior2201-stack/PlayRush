import { motion } from "motion/react";
import { Zap } from "lucide-react";

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  return (
    <motion.div 
      className="fixed inset-0 z-[200] bg-background flex flex-col items-center justify-center"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 2.5, duration: 0.5 }}
      onAnimationComplete={onComplete}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ 
          duration: 0.8,
          ease: "easeOut",
          repeat: 1,
          repeatType: "reverse"
        }}
        className="flex flex-col items-center gap-4"
      >
        <div className="w-24 h-24 bg-primary rounded-3xl glow-purple flex items-center justify-center relative overflow-hidden">
          <Zap className="w-12 h-12 text-white fill-white" />
          <motion.div 
            className="absolute inset-0 bg-white/20"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
        </div>
        <h1 className="text-5xl font-heading font-black tracking-tighter text-glow-purple italic">
          PLAYRUSH
        </h1>
        <div className="flex gap-1 mt-4">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-primary rounded-full"
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
