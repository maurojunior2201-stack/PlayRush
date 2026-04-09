import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, MessageCircle, Share2, Play, Trophy, TrendingUp, Video, Zap, Search, Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Link } from "react-router-dom";

const CLIPS = [
  {
    id: 1,
    user: "ShadowNinja",
    game: "CyberStrike 2077",
    likes: "12.4K",
    comments: "850",
    description: "Insane clutch in the final zone! 🚀 #gaming #cyberstrike",
    videoUrl: "https://picsum.photos/seed/clip1/1080/1920",
    avatar: "https://picsum.photos/seed/user1/100/100"
  },
  {
    id: 2,
    user: "NeonGhost",
    game: "Neon Runner",
    likes: "45.2K",
    comments: "2.1K",
    description: "New world record speedrun! 🏃‍♂️💨 #speedrun #neonrunner",
    videoUrl: "https://picsum.photos/seed/clip2/1080/1920",
    avatar: "https://picsum.photos/seed/user2/100/100"
  }
];

export default function Home() {
  const [activeClip, setActiveClip] = useState(0);

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden">
      {/* TikTok Style Feed */}
      <div className="flex-1 relative bg-black">
        <ScrollArea className="h-full snap-y snap-mandatory">
          {CLIPS.map((clip, i) => (
            <div key={clip.id} className="h-[calc(100vh-64px)] w-full snap-start relative flex items-center justify-center">
              <img 
                src={clip.videoUrl} 
                className="h-full w-full object-cover opacity-80" 
                alt="" 
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay Content */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 p-6 flex flex-col justify-end">
                <div className="max-w-xl space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full border-2 border-primary p-0.5 glow-purple">
                      <img src={clip.avatar} className="w-full h-full rounded-full" alt="" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">@{clip.user}</h3>
                      <Badge className="bg-primary/20 text-primary border-primary/30">Follow</Badge>
                    </div>
                  </div>
                  <p className="text-white/90 text-sm leading-relaxed">{clip.description}</p>
                  <Link to={`/game/${clip.id}`}>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass border-white/10 hover:border-primary/50 transition-all cursor-pointer">
                      <Zap className="w-4 h-4 text-primary" />
                      <span className="text-xs font-bold uppercase tracking-widest">{clip.game}</span>
                    </div>
                  </Link>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="absolute right-6 bottom-20 flex flex-col gap-6 items-center">
                <div className="flex flex-col items-center gap-1 group cursor-pointer">
                  <div className="w-14 h-14 rounded-full glass border-white/10 flex items-center justify-center group-hover:bg-primary/20 transition-all">
                    <Heart className="w-7 h-7 group-hover:fill-primary group-hover:text-primary" />
                  </div>
                  <span className="text-xs font-bold">{clip.likes}</span>
                </div>
                <div className="flex flex-col items-center gap-1 group cursor-pointer">
                  <div className="w-14 h-14 rounded-full glass border-white/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-all">
                    <MessageCircle className="w-7 h-7 group-hover:text-blue-500" />
                  </div>
                  <span className="text-xs font-bold">{clip.comments}</span>
                </div>
                <div className="flex flex-col items-center gap-1 group cursor-pointer">
                  <div className="w-14 h-14 rounded-full glass border-white/10 flex items-center justify-center group-hover:bg-accent/20 transition-all">
                    <Share2 className="w-7 h-7 group-hover:text-accent" />
                  </div>
                  <span className="text-xs font-bold">Share</span>
                </div>
              </div>
            </div>
          ))}
        </ScrollArea>
      </div>

      {/* Sidebar: Trending & Deals */}
      <aside className="hidden xl:flex flex-col w-96 border-l border-white/10 p-6 space-y-8 overflow-y-auto">
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading font-bold text-xl flex items-center gap-2 italic">
              <TrendingUp className="text-primary w-5 h-5" /> TRENDING
            </h2>
            <Button variant="ghost" size="sm" className="text-xs uppercase tracking-widest">View All</Button>
          </div>
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <Link key={i} to={`/game/${i}`} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white/5 transition-all border border-transparent hover:border-white/10 group">
                <div className="w-16 h-16 rounded-xl overflow-hidden glass border-white/10">
                  <img src={`https://picsum.photos/seed/game${i}/200/200`} className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt="" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm truncate">Trending Game {i}</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Action • RPG</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge className="bg-accent/20 text-accent text-[10px]">-40%</Badge>
                    <span className="text-xs font-bold">$34.99</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="glass p-6 rounded-3xl border-primary/20 bg-primary/5 space-y-4">
          <h3 className="font-heading font-bold text-lg italic text-primary">PLAYRUSH AI ASSISTANT</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            "I noticed you like Cyberpunk RPGs. There's a flash deal on 'Neon Runner' ending in 2 hours!"
          </p>
          <Button className="w-full rounded-xl bg-primary glow-purple font-bold">VIEW DEAL</Button>
        </section>

        <section className="space-y-4">
          <h2 className="font-heading font-bold text-xl italic text-glow-purple">TOP CREATORS</h2>
          <div className="space-y-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="flex items-center justify-between p-2">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-muted-foreground">0{i}</span>
                  <div className="w-10 h-10 rounded-full border border-white/10 p-0.5">
                    <img src={`https://picsum.photos/seed/creator${i}/100/100`} className="w-full h-full rounded-full" alt="" />
                  </div>
                  <span className="text-sm font-bold">CreatorName_{i}</span>
                </div>
                <Badge variant="outline" className="border-white/10">Follow</Badge>
              </div>
            ))}
          </div>
        </section>
      </aside>
    </div>
  );
}
