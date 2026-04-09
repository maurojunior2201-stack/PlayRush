import { useState } from "react";
import { Search, Filter, Tag, Clock, Bell, ChevronDown, Monitor, Gamepad2, Smartphone, Laptop } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Link } from "react-router-dom";

const DEALS = [
  { id: 1, title: "CyberStrike 2077", price: 34.99, original: 59.99, discount: "40%", platform: "PC", store: "Steam", time: "2h 45m", image: "https://picsum.photos/seed/cyber/400/250" },
  { id: 2, title: "Neon Runner", price: 14.99, original: 24.99, discount: "40%", platform: "PS5", store: "PS Store", time: "5h 12m", image: "https://picsum.photos/seed/neon/400/250" },
  { id: 3, title: "Hades II", price: 29.99, original: 29.99, discount: "0%", platform: "PC", store: "Epic", time: "New Release", image: "https://picsum.photos/seed/hades/400/250" },
  { id: 4, title: "Starfield", price: 44.99, original: 69.99, discount: "35%", platform: "Xbox", store: "Xbox Store", time: "1d 4h", image: "https://picsum.photos/seed/star/400/250" },
  { id: 5, title: "Elden Ring", price: 39.99, original: 59.99, discount: "33%", platform: "PC", store: "Steam", time: "12h 30m", image: "https://picsum.photos/seed/elden/400/250" },
  { id: 6, title: "Zelda: TotK", price: 59.99, original: 69.99, discount: "14%", platform: "Switch", store: "eShop", time: "2d 8h", image: "https://picsum.photos/seed/zelda/400/250" },
];

const PLATFORMS = [
  { name: "PC", icon: Laptop },
  { name: "PS5", icon: Gamepad2 },
  { name: "Xbox", icon: Monitor },
  { name: "Switch", icon: Smartphone },
];

export default function Deals() {
  const [activePlatform, setActivePlatform] = useState("All");

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-10">
      {/* Header & Filters */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-heading font-black tracking-tighter text-glow-purple italic uppercase">
              Exclusive Deals
            </h1>
            <p className="text-muted-foreground">Real-time price alerts and limited time offers.</p>
          </div>
          <div className="flex gap-2">
            <Button className="rounded-xl bg-accent glow-green font-bold flex items-center gap-2">
              <Bell className="w-4 h-4" /> SET PRICE ALERT
            </Button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input 
              placeholder="Search for games, stores, or platforms..." 
              className="h-14 pl-12 rounded-2xl bg-white/5 border-white/10 focus:ring-primary/50"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
            {["All", ...PLATFORMS.map(p => p.name)].map((p) => (
              <Button 
                key={p}
                onClick={() => setActivePlatform(p)}
                variant={activePlatform === p ? "default" : "outline"}
                className={`h-14 px-6 rounded-2xl border-white/10 font-bold ${activePlatform === p ? 'bg-primary glow-purple' : 'glass hover:bg-white/5'}`}
              >
                {p}
              </Button>
            ))}
            <Button variant="outline" className="h-14 px-6 rounded-2xl border-white/10 glass">
              <Filter className="w-5 h-5 mr-2" /> Filters
            </Button>
          </div>
        </div>
      </div>

      {/* Deals Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {DEALS.map((deal) => (
          <Link key={deal.id} to={`/game/${deal.id}`}>
            <Card className="group glass border-white/10 rounded-3xl overflow-hidden hover:border-primary/50 transition-all duration-300">
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={deal.image} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  alt={deal.title}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge className="bg-accent text-accent-foreground glow-green font-bold">-{deal.discount}</Badge>
                  <Badge className="bg-black/60 backdrop-blur-md border-white/10 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {deal.time}
                  </Badge>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Button className="rounded-xl bg-primary glow-purple font-bold">VIEW DETAILS</Button>
                </div>
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{deal.title}</h3>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">{deal.store} • {deal.platform}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-black text-white">${deal.price}</p>
                    <p className="text-xs text-muted-foreground line-through">${deal.original}</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-6 h-6 rounded-full border-2 border-background bg-white/10 overflow-hidden">
                        <img src={`https://picsum.photos/seed/user${i}/50/50`} alt="" />
                      </div>
                    ))}
                    <div className="w-6 h-6 rounded-full border-2 border-background bg-white/5 flex items-center justify-center text-[8px] font-bold">
                      +12
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-xs font-bold text-primary hover:text-primary hover:bg-primary/10 rounded-lg">
                    Add to Wishlist
                  </Button>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Newsletter / Alert Section */}
      <section className="glass rounded-[2.5rem] p-8 md:p-12 border-primary/20 bg-primary/5 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-6">
          <h2 className="text-3xl md:text-5xl font-heading font-black tracking-tighter italic uppercase">
            Never miss a <span className="text-primary text-glow-purple">Flash Deal</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Join 45,000+ gamers getting real-time alerts for the best prices on their favorite games.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Input 
              placeholder="Enter your email" 
              className="h-14 rounded-2xl bg-white/10 border-white/10 focus:ring-primary/50 flex-1"
            />
            <Button size="lg" className="h-14 px-8 rounded-2xl bg-primary glow-purple font-bold">
              SUBSCRIBE NOW
            </Button>
          </div>
        </div>
        <Tag className="absolute -right-10 -bottom-10 w-64 h-64 text-primary/5 rotate-12" />
      </section>
    </div>
  );
}
