import { Video, Upload, BarChart3, Users, DollarSign, Star, Play, Zap, TrendingUp, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function Creators() {
  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-10">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <Video className="w-8 h-8 text-primary glow-purple" />
            <h2 className="text-3xl md:text-5xl font-heading font-black tracking-tighter text-glow-purple italic uppercase">
              CREATOR STUDIO
            </h2>
          </div>
          <p className="text-muted-foreground">Manage your content, track your growth, and monetize your passion.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="rounded-2xl px-8 border-white/10 glass">
            Analytics
          </Button>
          <Button size="lg" className="rounded-2xl px-8 glow-purple flex items-center gap-2 font-bold">
            <Upload className="w-5 h-5" /> UPLOAD CLIP
          </Button>
        </div>
      </header>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Total Views", value: "1.2M", icon: Play, color: "text-blue-500" },
          { label: "Followers", value: "45.8K", icon: Users, color: "text-primary" },
          { label: "Engagement", value: "8.4%", icon: BarChart3, color: "text-accent" },
          { label: "Earnings", value: "$2,450", icon: DollarSign, color: "text-yellow-500" },
        ].map((stat) => (
          <Card key={stat.label} className="glass border-white/10 rounded-3xl">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold mb-1">{stat.label}</p>
                <p className="text-2xl font-black">{stat.value}</p>
              </div>
              <div className={stat.color}>
                <stat.icon className="w-8 h-8 opacity-80" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Content */}
        <section className="lg:col-span-2 space-y-6">
          <h3 className="text-2xl font-heading font-bold">Your Recent Clips</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="group relative aspect-video rounded-2xl overflow-hidden glass border-white/10">
                <img 
                  src={`https://picsum.photos/seed/clip${i}/600/400`} 
                  alt="" 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 rounded-full bg-primary/80 flex items-center justify-center glow-purple">
                    <Play className="w-6 h-6 fill-white" />
                  </div>
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center">
                  <Badge className="bg-black/50 backdrop-blur-md border-none">12.4K Views</Badge>
                  <span className="text-[10px] font-mono text-white/70">2 days ago</span>
                </div>
              </div>
            ))}
          </div>
          <Button variant="ghost" className="w-full rounded-xl text-muted-foreground hover:text-primary">View All Content</Button>
        </section>

        {/* Monetization & Missions */}
        <aside className="space-y-8">
          <Card className="glass border-primary/20 bg-primary/5 rounded-3xl overflow-hidden">
            <CardHeader>
              <CardTitle className="text-lg font-heading flex items-center gap-2">
                <Star className="text-primary w-5 h-5" /> Partner Program
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                  <span>Followers</span>
                  <span>45.8K / 50K</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-primary glow-purple" style={{ width: '91.6%' }} />
                </div>
              </div>
              <p className="text-xs text-muted-foreground">You're almost there! Reach 50K followers to unlock premium ad revenue and custom badges.</p>
              <Button className="w-full rounded-xl bg-primary glow-purple">Apply for Partnership</Button>
            </CardContent>
          </Card>

          <Card className="glass border-white/10 rounded-3xl">
            <CardHeader>
              <CardTitle className="text-lg font-heading">Weekly Missions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { task: "Upload 3 clips", reward: "500 XP", progress: "2/3" },
                { task: "Get 100 likes", reward: "200 XP", progress: "85/100" },
                { task: "Share 5 deals", reward: "100 XP", progress: "5/5", completed: true },
              ].map((mission, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                  <div>
                    <p className="text-sm font-bold">{mission.task}</p>
                    <p className="text-[10px] text-accent font-mono">{mission.reward}</p>
                  </div>
                  <div className="text-right">
                    <p className={mission.completed ? "text-accent text-xs font-bold" : "text-xs font-bold"}>
                      {mission.completed ? "DONE" : mission.progress}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
