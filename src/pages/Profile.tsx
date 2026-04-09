import { User, Settings, Shield, Gamepad2, Award, History, Library, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function Profile() {
  return (
    <div className="min-h-screen">
      {/* Profile Header */}
      <div className="relative h-64 md:h-80">
        <img 
          src="https://picsum.photos/seed/banner/1920/600" 
          className="w-full h-full object-cover opacity-50"
          alt="Banner"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        
        <div className="absolute -bottom-16 left-4 md:left-8 flex flex-col md:flex-row items-end gap-6">
          <div className="relative">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-3xl bg-gradient-to-br from-primary to-secondary p-1 glow-purple">
              <div className="w-full h-full rounded-[1.4rem] bg-background overflow-hidden">
                <img src="https://picsum.photos/seed/avatar/200/200" alt="Avatar" />
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-accent flex items-center justify-center glow-green border-4 border-background">
              <Shield className="w-5 h-5 text-accent-foreground" />
            </div>
          </div>
          
          <div className="pb-4 space-y-1">
            <div className="flex items-center gap-3">
              <h2 className="text-3xl md:text-4xl font-heading font-black tracking-tighter">GamerPro_22</h2>
              <Badge className="bg-primary/20 text-primary border-primary/30">LVL 42</Badge>
            </div>
            <p className="text-muted-foreground">"Master of the Neon Realms. Speedrunner & Deal Hunter."</p>
            <div className="flex gap-4 pt-2">
              <div className="text-center">
                <p className="text-sm font-bold">12.4K</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Followers</p>
              </div>
              <div className="text-center">
                <p className="text-sm font-bold">850</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Following</p>
              </div>
              <div className="text-center">
                <p className="text-sm font-bold">156</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Games</p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-4 right-4 md:right-8 flex gap-2">
          <Button variant="outline" size="sm" className="rounded-xl border-white/10 glass">
            <Settings className="w-4 h-4 mr-2" /> Settings
          </Button>
          <Button variant="outline" size="sm" className="rounded-xl border-white/10 glass">
            <Share2 className="w-4 h-4 mr-2" /> Share
          </Button>
        </div>
      </div>

      {/* Profile Content */}
      <div className="mt-24 px-4 md:px-8 max-w-7xl mx-auto pb-20">
        <Tabs defaultValue="library" className="space-y-8">
          <TabsList className="bg-white/5 border border-white/10 p-1 rounded-2xl h-auto flex-wrap justify-start">
            <TabsTrigger value="library" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:glow-purple py-2 px-6">
              <Library className="w-4 h-4 mr-2" /> Library
            </TabsTrigger>
            <TabsTrigger value="achievements" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:glow-purple py-2 px-6">
              <Award className="w-4 h-4 mr-2" /> Achievements
            </TabsTrigger>
            <TabsTrigger value="stats" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:glow-purple py-2 px-6">
              <Gamepad2 className="w-4 h-4 mr-2" /> Stats
            </TabsTrigger>
            <TabsTrigger value="history" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:glow-purple py-2 px-6">
              <History className="w-4 h-4 mr-2" /> History
            </TabsTrigger>
          </TabsList>

          <TabsContent value="library" className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
                <div key={i} className="group relative aspect-[3/4] rounded-2xl overflow-hidden glass border-white/10">
                  <img 
                    src={`https://picsum.photos/seed/game${i}/300/400`} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    alt=""
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-primary">Played 42h</p>
                    <p className="text-xs font-bold truncate">Game Title {i}</p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="stats">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="glass border-white/10 rounded-3xl">
                <CardContent className="p-6 space-y-4">
                  <h4 className="font-heading font-bold text-primary">Playtime Distribution</h4>
                  <div className="space-y-3">
                    {[
                      { label: "Action/RPG", value: 45, color: "bg-primary" },
                      { label: "FPS", value: 30, color: "bg-secondary" },
                      { label: "Strategy", value: 15, color: "bg-accent" },
                      { label: "Indie", value: 10, color: "bg-white/20" },
                    ].map((item) => (
                      <div key={item.label} className="space-y-1">
                        <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                          <span>{item.label}</span>
                          <span>{item.value}%</span>
                        </div>
                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <div className={`h-full ${item.color}`} style={{ width: `${item.value}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="glass border-white/10 rounded-3xl md:col-span-2">
                <CardContent className="p-6">
                  <h4 className="font-heading font-bold text-primary mb-6">Activity Heatmap</h4>
                  <div className="grid grid-cols-7 gap-2">
                    {Array.from({ length: 7 * 12 }).map((_, i) => (
                      <div 
                        key={i} 
                        className={cn(
                          "aspect-square rounded-sm",
                          i % 5 === 0 ? "bg-primary/60 glow-purple" : 
                          i % 3 === 0 ? "bg-primary/20" : "bg-white/5"
                        )} 
                      />
                    ))}
                  </div>
                  <div className="mt-4 flex justify-between text-[10px] text-muted-foreground uppercase tracking-widest">
                    <span>Less Active</span>
                    <span>More Active</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
