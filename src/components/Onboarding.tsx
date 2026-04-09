import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { ChevronRight, Zap, Target, Users } from "lucide-react";

const STEPS = [
  {
    title: "DISCOVER",
    subtitle: "The Future of Gaming",
    description: "Explore a personalized feed of the best gaming clips and news.",
    icon: Zap,
    color: "text-primary",
    glow: "glow-purple"
  },
  {
    title: "SAVE",
    subtitle: "Exclusive Deals",
    description: "Get real-time alerts for the best prices across all platforms.",
    icon: Target,
    color: "text-accent",
    glow: "glow-green"
  },
  {
    title: "CONNECT",
    subtitle: "Join the Community",
    description: "Share your best moments and connect with millions of gamers.",
    icon: Users,
    color: "text-blue-500",
    glow: "glow-blue"
  }
];

export default function Onboarding({ onComplete }: { onComplete: () => void }) {
  const [currentStep, setCurrentStep] = useState(0);

  const next = () => {
    if (currentStep === STEPS.length - 1) {
      onComplete();
    } else {
      setCurrentStep(prev => prev + 1);
    }
  };

  const step = STEPS[currentStep];

  return (
    <div className="fixed inset-0 z-[150] bg-background flex flex-col p-8 overflow-hidden">
      <div className="flex-1 flex flex-col items-center justify-center text-center space-y-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -100, opacity: 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 100 }}
            className="space-y-8 flex flex-col items-center"
          >
            <div className={`w-32 h-32 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center ${step.glow}`}>
              <step.icon className={`w-16 h-16 ${step.color}`} />
            </div>
            
            <div className="space-y-2">
              <h2 className={`text-5xl font-heading font-black tracking-tighter ${step.color} italic`}>
                {step.title}
              </h2>
              <p className="text-2xl font-bold">{step.subtitle}</p>
              <p className="text-muted-foreground max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex justify-center gap-2">
          {STEPS.map((_, i) => (
            <div 
              key={i} 
              className={`h-1 rounded-full transition-all duration-300 ${i === currentStep ? "w-8 bg-primary" : "w-2 bg-white/10"}`} 
            />
          ))}
        </div>
        
        <Button 
          onClick={next}
          size="lg" 
          className="w-full h-16 rounded-2xl text-lg font-bold glow-purple group"
        >
          {currentStep === STEPS.length - 1 ? "GET STARTED" : "NEXT"}
          <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Button>
        
        <button 
          onClick={onComplete}
          className="text-muted-foreground text-sm font-bold uppercase tracking-widest hover:text-foreground transition-colors"
        >
          Skip
        </button>
      </div>
    </div>
  );
}
