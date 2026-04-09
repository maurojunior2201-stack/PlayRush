import { Home, Tag, Video, Users, User, Search, Bell, Bot, X, Send, Sparkles, Zap, Settings, LogOut } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import React, { useState, useEffect } from "react";
import { getGameRecommendation } from "@/services/gemini";
import { generateLogo } from "@/services/logoGenerator";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { Separator } from "./ui/separator";

const navItems = [
  { icon: Home, label: "Início", path: "/" },
  { icon: Tag, label: "Ofertas", path: "/deals" },
  { icon: Video, label: "Criadores", path: "/creators" },
  { icon: Users, label: "Comunidade", path: "/community" },
  { icon: User, label: "Perfil", path: "/profile" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [aiMessage, setAiMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'ai', content: any }[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);

  useEffect(() => {
    const fetchLogo = async () => {
      const url = await generateLogo();
      if (url) setLogoUrl(url);
    };
    fetchLogo();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    window.location.reload();
  };

  const handleAiSearch = async () => {
    if (!aiMessage.trim()) return;
    
    const userMsg = aiMessage;
    setAiMessage("");
    setChatHistory(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    try {
      const result = await getGameRecommendation(userMsg);
      setChatHistory(prev => [...prev, { role: 'ai', content: result }]);
    } catch (error) {
      setChatHistory(prev => [...prev, { role: 'ai', content: { recommendations: [], error: "Desculpe, não consegui processar isso." } }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r border-white/10 p-6 sticky top-0 h-screen glass">
        <div className="flex items-center gap-2 mb-10">
          {logoUrl ? (
            <img src={logoUrl} alt="PLAYRUSH" className="w-10 h-10 rounded-xl glow-purple" />
          ) : (
            <div className="w-10 h-10 bg-primary rounded-xl glow-purple flex items-center justify-center">
              <Zap className="w-6 h-6 text-white fill-white" />
            </div>
          )}
          <h1 className="font-heading text-2xl font-black tracking-tighter text-glow-purple italic">PLAYRUSH</h1>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group",
                location.pathname === item.path
                  ? "bg-primary/20 text-primary glow-purple"
                  : "hover:bg-white/5 text-muted-foreground hover:text-foreground"
              )}
            >
              <item.icon className={cn("w-5 h-5", location.pathname === item.path && "text-primary")} />
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-white/10 space-y-4">
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary p-0.5">
              <div className="w-full h-full rounded-full bg-background overflow-hidden">
                <img src="https://picsum.photos/seed/gamer/100/100" alt="" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate">GamerPro_22</p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Level 42</p>
            </div>
            <Settings className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
          </div>
          <Button 
            variant="ghost" 
            className="w-full justify-start text-muted-foreground hover:text-red-500 hover:bg-red-500/10 rounded-xl"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4 mr-2" /> Sair
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative pb-20 md:pb-0">
        {/* Top Header */}
        <header className="sticky top-0 z-40 w-full glass border-b border-white/10 px-6 py-4 flex items-center justify-between">
          <div className="md:hidden flex items-center gap-2">
            {logoUrl ? (
              <img src={logoUrl} alt="PLAYRUSH" className="w-8 h-8 rounded-lg glow-purple" />
            ) : (
              <div className="w-8 h-8 bg-primary rounded-lg glow-purple flex items-center justify-center">
                <Zap className="w-5 h-5 text-white fill-white" />
              </div>
            )}
            <h1 className="font-heading text-xl font-black tracking-tighter italic">PLAYRUSH</h1>
          </div>
          
          <div className="hidden md:flex flex-1 max-w-md mx-4">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Buscar jogos, criadores..." 
                className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsAiOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-all border border-primary/20 glow-purple"
            >
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-widest hidden sm:inline">Assistente IA</span>
            </button>
            
            <Sheet>
              <SheetTrigger asChild>
                <button className="p-2 rounded-full hover:bg-white/5 relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full glow-green" />
                </button>
              </SheetTrigger>
              <SheetContent className="glass border-white/10 w-[400px] sm:w-[540px]">
                <SheetHeader>
                  <SheetTitle className="font-heading text-2xl font-black italic text-primary">NOTIFICAÇÕES</SheetTitle>
                </SheetHeader>
                <div className="mt-8 space-y-6">
                  {[
                    { title: "Alerta de Queda de Preço!", desc: "CyberStrike 2077 está com 40% de desconto no Steam.", time: "2m atrás", type: "deal" },
                    { title: "Novo Clip de ShadowNinja", desc: "Confira o último clutch insano!", time: "15m atrás", type: "creator" },
                    { title: "Evento da Comunidade", desc: "O torneio de Neon Runner começa em 1 hora.", time: "1h atrás", type: "event" },
                  ].map((notif, i) => (
                    <div key={i} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/30 transition-all cursor-pointer group">
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
                        notif.type === 'deal' ? "bg-accent/20 text-accent glow-green" : "bg-primary/20 text-primary glow-purple"
                      )}>
                        {notif.type === 'deal' ? <Tag className="w-6 h-6" /> : <Video className="w-6 h-6" />}
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between items-center">
                          <p className="font-bold text-sm group-hover:text-primary transition-colors">{notif.title}</p>
                          <span className="text-[10px] text-muted-foreground font-mono">{notif.time}</span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">{notif.desc}</p>
                      </div>
                    </div>
                  ))}
                  <Button variant="ghost" className="w-full rounded-xl text-muted-foreground">Marcar todas como lidas</Button>
                </div>
              </SheetContent>
            </Sheet>

            <button className="md:hidden w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary" />
          </div>
        </header>

        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass border-t border-white/10 px-6 py-3 flex items-center justify-between">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex flex-col items-center gap-1 transition-all duration-300",
              location.pathname === item.path ? "text-primary" : "text-muted-foreground"
            )}
          >
            <item.icon className={cn("w-6 h-6", location.pathname === item.path && "glow-purple")} />
            <span className="text-[10px] font-medium uppercase tracking-widest">{item.label}</span>
          </Link>
        ))}
      </nav>
      {/* AI Assistant Modal */}
      {isAiOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-2xl glass rounded-3xl overflow-hidden border-primary/30 flex flex-col h-[600px] shadow-2xl glow-purple">
            <header className="p-6 border-b border-white/10 flex items-center justify-between bg-primary/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center glow-purple">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg">PLAYRUSH IA</h3>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Seu Concierge Pessoal de Jogos</p>
                </div>
              </div>
              <button 
                onClick={() => setIsAiOpen(false)}
                className="p-2 rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </header>

            <ScrollArea className="flex-1 p-6">
              <div className="space-y-6">
                {chatHistory.length === 0 && (
                  <div className="text-center py-10 space-y-4">
                    <Sparkles className="w-12 h-12 text-primary mx-auto opacity-50" />
                    <p className="text-muted-foreground">Peça recomendações de jogos, resumos de ofertas ou dicas de jogos!</p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {["Recomendar RPGs", "Melhores ofertas hoje", "Como subir de nível rápido?"].map(hint => (
                        <button 
                          key={hint}
                          onClick={() => setAiMessage(hint)}
                          className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs hover:bg-primary/10 hover:border-primary/30 transition-all"
                        >
                          {hint}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {chatHistory.map((msg, i) => (
                  <div key={i} className={cn("flex flex-col", msg.role === 'user' ? "items-end" : "items-start")}>
                    <div className={cn(
                      "max-w-[80%] p-4 rounded-2xl",
                      msg.role === 'user' ? "bg-primary text-primary-foreground glow-purple" : "bg-white/5 border border-white/10"
                    )}>
                      {msg.role === 'user' ? (
                        <p className="text-sm">{msg.content}</p>
                      ) : (
                        <div className="space-y-4">
                          {msg.content.recommendations?.length > 0 ? (
                            <div className="space-y-4">
                              <p className="text-sm font-bold text-primary">Encontrei algumas correspondências para você:</p>
                              {msg.content.recommendations.map((rec: any, idx: number) => (
                                <div key={idx} className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-2">
                                  <div className="flex justify-between items-center">
                                    <span className="font-bold text-sm">{rec.title}</span>
                                    <Badge className="bg-accent text-accent-foreground">{rec.matchPercentage}% Compatibilidade</Badge>
                                  </div>
                                  <p className="text-xs text-muted-foreground">{rec.reason}</p>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-sm">{msg.content.error || "Estou pronto para ajudar!"}</p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex items-center gap-2 text-primary">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                )}
              </div>
            </ScrollArea>

            <footer className="p-6 border-t border-white/10 glass">
              <div className="relative">
                <Input 
                  value={aiMessage}
                  onChange={(e) => setAiMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAiSearch()}
                  placeholder="Pergunte ao PLAYRUSH IA..." 
                  className="rounded-2xl bg-white/5 border-white/10 py-6 pr-12 focus:ring-primary/50"
                />
                <Button 
                  onClick={handleAiSearch}
                  size="sm" 
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl bg-primary glow-purple"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </footer>
          </div>
        </div>
      )}
    </div>
  );
}
