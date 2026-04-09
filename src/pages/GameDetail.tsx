import { useParams, Link } from "react-router-dom";
import { Play, Star, Clock, Tag, ExternalLink, Heart, ArrowLeft, TrendingUp, MessageSquare, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent } from "@/components/ui/card";

export default function GameDetail() {
  const { id } = useParams();

  // Mock data for the game
  const game = {
    title: "CyberStrike 2077",
    developer: "Neon Interactive",
    rating: 4.8,
    reviews: 1240,
    price: 34.99,
    originalPrice: 59.99,
    discount: "40%",
    platforms: ["PC", "PS5", "Xbox Series X"],
    tags: ["Action", "RPG", "Cyberpunk", "Open World"],
    description: "CyberStrike 2077 is an open-world, action-adventure story set in Night City, a megalopolis obsessed with power, glamour and body modification. You play as V, a mercenary outlaw going after a one-of-a-kind implant that is the key to immortality.",
    history: [
      { date: "Jan", price: 59.99 },
      { date: "Feb", price: 59.99 },
      { date: "Mar", price: 34.99 },
      { date: "Apr", price: 34.99 },
    ]
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Hero Section */}
      <div className="relative h-[400px] md:h-[500px]">
        <img 
          src="https://picsum.photos/seed/cyberstrike/1920/1080" 
          className="w-full h-full object-cover opacity-60"
          alt={game.title}
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        
        <div className="absolute top-6 left-6">
          <Link to="/">
            <Button variant="outline" size="icon" className="rounded-full glass border-white/10">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
        </div>

        <div className="absolute bottom-10 left-6 right-6 md:left-12 md:right-12 flex flex-col md:flex-row items-end justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="flex flex-wrap gap-2">
              {game.tags.map(tag => (
                <Badge key={tag} variant="outline" className="glass border-white/10">{tag}</Badge>
              ))}
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-black tracking-tighter text-glow-purple italic">
              {game.title}
            </h1>
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-1 text-yellow-500">
                <Star className="w-4 h-4 fill-yellow-500" />
                <span className="font-bold">{game.rating}</span>
                <span className="text-muted-foreground">({game.reviews} reviews)</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>45h Playtime</span>
              </div>
            </div>
          </div>

          <div className="glass p-6 rounded-3xl border-primary/20 flex flex-col gap-4 w-full md:w-auto min-w-[280px]">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-3xl font-black text-white">${game.price}</span>
                <span className="text-sm text-muted-foreground line-through">${game.originalPrice}</span>
              </div>
              <Badge className="bg-accent text-accent-foreground glow-green text-lg py-1 px-3">-{game.discount}</Badge>
            </div>
            <div className="flex gap-2">
              <Button className="flex-1 rounded-xl bg-primary glow-purple h-12 font-bold">BUY NOW</Button>
              <Button variant="outline" size="icon" className="rounded-xl border-white/10 h-12 w-12 glass">
                <Heart className="w-5 h-5" />
              </Button>
            </div>
            <p className="text-[10px] text-center text-muted-foreground uppercase tracking-widest">Available on: {game.platforms.join(", ")}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Info */}
        <div className="lg:col-span-2 space-y-12">
          <section className="space-y-4">
            <h2 className="text-2xl font-heading font-bold">About the Game</h2>
            <p className="text-muted-foreground leading-relaxed">
              {game.description}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-heading font-bold">Price History</h2>
            <div className="glass p-6 rounded-3xl border-white/10 h-48 flex items-end justify-between gap-2">
              {game.history.map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div 
                    className="w-full bg-primary/20 border-t-2 border-primary rounded-t-lg transition-all duration-1000" 
                    style={{ height: `${(h.price / 60) * 100}%` }}
                  />
                  <span className="text-[10px] font-mono text-muted-foreground uppercase">{h.date}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-heading font-bold">Community Reviews</h2>
              <Button variant="ghost" className="text-primary">Write a Review</Button>
            </div>
            <div className="space-y-4">
              {[1, 2].map(i => (
                <div key={i} className="glass p-6 rounded-3xl border-white/10 space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 overflow-hidden">
                        <img src={`https://picsum.photos/seed/reviewer${i}/100/100`} alt="" />
                      </div>
                      <div>
                        <p className="font-bold text-sm">Gamer_{i}23</p>
                        <div className="flex text-yellow-500">
                          {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-3 h-3 fill-current" />)}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] text-muted-foreground font-mono">2 days ago</span>
                  </div>
                  <p className="text-sm text-white/80 italic">
                    "Absolutely stunning visuals and the gameplay is top-notch. The latest patch fixed most of the bugs. Highly recommended!"
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Media & Related */}
        <div className="space-y-12">
          <section className="space-y-4">
            <h2 className="text-2xl font-heading font-bold">Media</h2>
            <div className="grid grid-cols-2 gap-2">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="relative aspect-video rounded-xl overflow-hidden glass border-white/10 group cursor-pointer">
                  <img src={`https://picsum.photos/seed/media${i}/400/300`} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" alt="" />
                  {i === 1 && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Play className="w-8 h-8 text-white fill-white glow-purple" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="glass p-6 rounded-3xl border-primary/20 bg-primary/5 space-y-4">
            <h3 className="font-heading font-bold flex items-center gap-2">
              <TrendingUp className="text-primary w-5 h-5" /> Creator Clips
            </h3>
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-16 h-10 rounded-lg overflow-hidden glass border-white/10 relative">
                    <img src={`https://picsum.photos/seed/clip${i}/200/100`} className="w-full h-full object-cover" alt="" />
                    <Play className="absolute inset-0 m-auto w-3 h-3 text-white fill-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold truncate group-hover:text-primary transition-colors">Insane Boss Fight!</p>
                    <p className="text-[10px] text-muted-foreground">by ShadowNinja</p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full rounded-xl border-white/10">Watch More</Button>
          </section>
        </div>
      </div>
    </div>
  );
}
