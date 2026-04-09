import { Users, MessageSquare, Hash, TrendingUp, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Community() {
  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden">
      {/* Channels Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-white/10 bg-black/20">
        <div className="p-4 border-b border-white/10">
          <Button className="w-full rounded-xl bg-primary/10 text-primary hover:bg-primary/20 border border-primary/20 flex items-center gap-2">
            <Plus className="w-4 h-4" /> Create Group
          </Button>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-6">
            <div className="space-y-2">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-2">Trending Groups</p>
              {[
                { name: "CyberStrike 2077", members: "12.4K", icon: "🎮" },
                { name: "Neon Runner Speedruns", members: "5.2K", icon: "🏃" },
                { name: "Daily Deals Hunters", members: "45K", icon: "💸" },
                { name: "PLAYRUSH Creators", members: "8.9K", icon: "🎥" },
              ].map((group) => (
                <button key={group.name} className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors group">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-lg">{group.icon}</div>
                  <div className="text-left">
                    <p className="text-sm font-bold group-hover:text-primary transition-colors">{group.name}</p>
                    <p className="text-[10px] text-muted-foreground">{group.members} members</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-2">Your Groups</p>
              {[
                { name: "Hades II Fans", icon: "🔥" },
                { name: "Switch Collectors", icon: "🕹️" },
              ].map((group) => (
                <button key={group.name} className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-lg">{group.icon}</div>
                  <p className="text-sm font-bold">{group.name}</p>
                </button>
              ))}
            </div>
          </div>
        </ScrollArea>
      </aside>

      {/* Chat Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-black/10">
        <header className="p-4 border-b border-white/10 flex items-center justify-between glass">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary glow-purple">
              <Hash className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold">CyberStrike 2077</h3>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest">General Discussion • 1,240 online</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="rounded-full"><Search className="w-5 h-5" /></Button>
            <Button variant="ghost" size="icon" className="rounded-full"><Users className="w-5 h-5" /></Button>
          </div>
        </header>

        <ScrollArea className="flex-1 p-6">
          <div className="space-y-8">
            {[
              { user: "NeonGhost", avatar: "1", time: "12:45 PM", message: "Anyone found the secret boss in the industrial district yet?", likes: 12 },
              { user: "CyberSamurai", avatar: "2", time: "12:46 PM", message: "Yeah, you need the level 4 hacking chip. It's hidden behind the neon sign in sector 7.", likes: 45 },
              { user: "GamerPro_22", avatar: "3", time: "12:48 PM", message: "Thanks! I've been looking for that for hours. 🚀", likes: 5 },
              { user: "ShadowNinja", avatar: "4", time: "12:50 PM", message: "Check out my latest clip, I actually managed to cheese that boss with a grenade launcher lol", likes: 89, hasClip: true },
            ].map((msg, i) => (
              <div key={i} className="flex gap-4 group">
                <Avatar className="w-10 h-10 rounded-xl border border-white/10">
                  <AvatarImage src={`https://picsum.photos/seed/user${msg.avatar}/100/100`} />
                  <AvatarFallback>{msg.user[0]}</AvatarFallback>
                </Avatar>
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm hover:underline cursor-pointer">{msg.user}</span>
                    <span className="text-[10px] text-muted-foreground font-mono">{msg.time}</span>
                  </div>
                  <div className="text-sm text-white/90 leading-relaxed">
                    {msg.message}
                  </div>
                  {msg.hasClip && (
                    <div className="mt-3 aspect-video max-w-sm rounded-2xl overflow-hidden border border-white/10 relative group/clip">
                      <img src="https://picsum.photos/seed/gameclip/600/400" className="w-full h-full object-cover opacity-60" alt="" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-10 h-10 rounded-full bg-primary/80 flex items-center justify-center glow-purple">
                          <TrendingUp className="w-5 h-5 rotate-90" />
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="flex items-center gap-4 pt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="text-[10px] font-bold text-muted-foreground hover:text-primary uppercase tracking-widest">Reply</button>
                    <button className="text-[10px] font-bold text-muted-foreground hover:text-accent uppercase tracking-widest">Like ({msg.likes})</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        <footer className="p-4 glass border-t border-white/10">
          <div className="relative">
            <Input 
              placeholder="Message #CyberStrike-2077" 
              className="rounded-2xl bg-white/5 border-white/10 py-6 pr-12 focus:ring-primary/50"
            />
            <Button size="sm" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl bg-primary glow-purple">
              Send
            </Button>
          </div>
        </footer>
      </main>

      {/* Right Sidebar: Active Members */}
      <aside className="hidden xl:flex flex-col w-64 border-l border-white/10 bg-black/20 p-4 space-y-6">
        <div className="space-y-4">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-2">Online — 12</p>
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group">
              <div className="relative">
                <Avatar className="w-8 h-8 rounded-lg border border-white/10">
                  <AvatarImage src={`https://picsum.photos/seed/online${i}/100/100`} />
                </Avatar>
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-accent rounded-full border-2 border-background glow-green" />
              </div>
              <div>
                <p className="text-xs font-bold group-hover:text-primary transition-colors">User_{i}</p>
                <p className="text-[10px] text-muted-foreground truncate">Playing CyberStrike 2077</p>
              </div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
