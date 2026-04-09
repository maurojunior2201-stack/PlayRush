import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Zap, Mail, Lock, User, Github, Chrome } from "lucide-react";

export default function Auth({ onComplete }: { onComplete: () => void }) {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="fixed inset-0 z-[140] bg-background flex flex-col p-8 overflow-y-auto">
      <div className="max-w-md mx-auto w-full flex-1 flex flex-col justify-center space-y-10 py-10">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 bg-primary rounded-2xl glow-purple flex items-center justify-center">
            <Zap className="w-8 h-8 text-white fill-white" />
          </div>
          <h1 className="text-4xl font-heading font-black tracking-tighter italic">
            PLAYRUSH
          </h1>
          <p className="text-muted-foreground text-center">
            {isLogin ? "Welcome back, Legend." : "Join the elite gaming circle."}
          </p>
        </div>

        <div className="space-y-4">
          {!isLogin && (
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input 
                placeholder="Gamer Tag" 
                className="h-14 pl-12 rounded-2xl bg-white/5 border-white/10 focus:ring-primary/50"
              />
            </div>
          )}
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input 
              placeholder="Email Address" 
              className="h-14 pl-12 rounded-2xl bg-white/5 border-white/10 focus:ring-primary/50"
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input 
              type="password"
              placeholder="Password" 
              className="h-14 pl-12 rounded-2xl bg-white/5 border-white/10 focus:ring-primary/50"
            />
          </div>
          
          {isLogin && (
            <div className="text-right">
              <button className="text-xs text-primary font-bold hover:underline">Forgot Password?</button>
            </div>
          )}

          <Button 
            onClick={onComplete}
            className="w-full h-14 rounded-2xl text-lg font-bold glow-purple"
          >
            {isLogin ? "LOGIN" : "SIGN UP"}
          </Button>
        </div>

        <div className="space-y-6">
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <span className="relative px-4 bg-background text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
              Or continue with
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="h-14 rounded-2xl border-white/10 glass">
              <Chrome className="w-5 h-5 mr-2" /> Google
            </Button>
            <Button variant="outline" className="h-14 rounded-2xl border-white/10 glass">
              <Github className="w-5 h-5 mr-2" /> GitHub
            </Button>
          </div>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-primary font-bold hover:underline"
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
}
