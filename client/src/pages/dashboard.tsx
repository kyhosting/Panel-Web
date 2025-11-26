import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { 
  Bot, 
  Plus, 
  Play, 
  Square, 
  RotateCcw, 
  Trash2, 
  Crown, 
  LayoutDashboard, 
  Zap,
  Copy,
  LogOut,
  User
} from "lucide-react";
import type { Bot as BotType, User as UserType } from "@shared/schema";

function BotCard({ bot, onRestart, onStop, onDelete }: {
  bot: BotType;
  onRestart: (id: string) => void;
  onStop: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const [showToken, setShowToken] = useState(false);
  const { toast } = useToast();

  const maskToken = (token: string) => {
    return token.slice(0, 6) + "****" + token.slice(-4);
  };

  const copyToken = () => {
    navigator.clipboard.writeText(bot.botToken);
    toast({ title: "Copied", description: "Bot token copied to clipboard" });
  };

  const isRunning = bot.status === "running";
  const isError = bot.status === "error";

  return (
    <Card className="glassmorphism hover-elevate" data-testid={`card-bot-${bot.id}`}>
      <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full ${isRunning ? 'bg-green-500 status-pulse' : isError ? 'bg-red-500' : 'bg-gray-500'}`} />
          <div>
            <CardTitle className="text-lg">{bot.botName}</CardTitle>
            <CardDescription className="font-mono text-xs">
              {bot.id}
            </CardDescription>
          </div>
        </div>
        <Badge variant={bot.version === 2 ? "default" : "secondary"} className="flex items-center gap-1">
          {bot.version === 2 && <Crown className="h-3 w-3" />}
          V{bot.version}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Status:</span>
          <Badge 
            variant={isRunning ? "default" : isError ? "destructive" : "secondary"}
            className={isRunning ? "bg-green-500/20 text-green-400 border-green-500/50" : ""}
          >
            {bot.status}
          </Badge>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Token:</span>
          <div className="flex items-center gap-2">
            <code className="font-mono text-xs text-secondary">
              {showToken ? bot.botToken : maskToken(bot.botToken)}
            </code>
            <Button
              size="icon"
              variant="ghost"
              className="h-6 w-6"
              onClick={copyToken}
              data-testid={`button-copy-token-${bot.id}`}
            >
              <Copy className="h-3 w-3" />
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Telegram ID:</span>
          <code className="font-mono text-xs">{bot.telegramId}</code>
        </div>

        {bot.restartCount > 0 && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Restarts:</span>
            <span className="text-orange-400">{bot.restartCount}</span>
          </div>
        )}

        <div className="flex gap-2 pt-2">
          {isRunning ? (
            <Button
              size="sm"
              variant="outline"
              className="flex-1"
              onClick={() => onStop(bot.id)}
              data-testid={`button-stop-${bot.id}`}
            >
              <Square className="h-3 w-3 mr-1" />
              Stop
            </Button>
          ) : (
            <Button
              size="sm"
              className="flex-1"
              onClick={() => onRestart(bot.id)}
              data-testid={`button-start-${bot.id}`}
            >
              <Play className="h-3 w-3 mr-1" />
              Start
            </Button>
          )}
          <Button
            size="sm"
            variant="outline"
            onClick={() => onRestart(bot.id)}
            data-testid={`button-restart-${bot.id}`}
          >
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button
            size="sm"
            variant="destructive"
            onClick={() => onDelete(bot.id)}
            data-testid={`button-delete-${bot.id}`}
          >
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function AddBotDialog({ isPremium }: { isPremium: boolean }) {
  const [open, setOpen] = useState(false);
  const [botName, setBotName] = useState("");
  const [botToken, setBotToken] = useState("");
  const [telegramId, setTelegramId] = useState("");
  const { toast } = useToast();

  const addBotMutation = useMutation({
    mutationFn: async (data: { botName: string; botToken: string; telegramId: string; version: number }) => {
      return await apiRequest("POST", "/api/user/addBot", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user/bots"] });
      setOpen(false);
      setBotName("");
      setBotToken("");
      setTelegramId("");
      toast({
        title: "Bot Created",
        description: "Your bot is being deployed. This may take a moment.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to add bot",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addBotMutation.mutate({
      botName,
      botToken,
      telegramId,
      version: isPremium ? 2 : 1,
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="neon-glow-purple" data-testid="button-add-bot">
          <Plus className="h-4 w-4 mr-2" />
          Add New Bot
        </Button>
      </DialogTrigger>
      <DialogContent className="glassmorphism border-primary/30">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-primary" />
            Add New Bot
          </DialogTitle>
          <DialogDescription>
            Deploy a new Telegram bot ({isPremium ? "V2 Python - Premium" : "V1 NodeJS - Free"})
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="bot-name">Bot Name</Label>
            <Input
              id="bot-name"
              placeholder="My Awesome Bot"
              value={botName}
              onChange={(e) => setBotName(e.target.value)}
              required
              data-testid="input-bot-name"
              className="bg-input"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="bot-token">Bot Token</Label>
            <Input
              id="bot-token"
              placeholder="123456789:ABCdefGHIjklMNOpqrsTUVwxyz"
              value={botToken}
              onChange={(e) => setBotToken(e.target.value)}
              required
              data-testid="input-bot-token"
              className="bg-input font-mono text-sm"
            />
            <p className="text-xs text-muted-foreground">
              Get this from @BotFather on Telegram
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="owner-telegram-id">Owner Telegram ID</Label>
            <Input
              id="owner-telegram-id"
              placeholder="123456789"
              value={telegramId}
              onChange={(e) => setTelegramId(e.target.value)}
              required
              data-testid="input-owner-telegram-id"
              className="bg-input font-mono"
            />
          </div>

          <Button
            type="submit"
            className="w-full neon-glow-purple"
            disabled={addBotMutation.isPending}
            data-testid="button-submit-bot"
          >
            {addBotMutation.isPending ? "Deploying..." : "Deploy Bot"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function DashboardContent() {
  const { toast } = useToast();

  const { data: user, isLoading: userLoading } = useQuery<UserType>({
    queryKey: ["/api/user/me"],
  });

  const { data: bots, isLoading: botsLoading } = useQuery<BotType[]>({
    queryKey: ["/api/user/bots"],
  });

  const restartMutation = useMutation({
    mutationFn: async (botId: string) => {
      return await apiRequest("POST", `/api/user/bot/${botId}/restart`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user/bots"] });
      toast({ title: "Bot Restarted", description: "Bot is starting up..." });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const stopMutation = useMutation({
    mutationFn: async (botId: string) => {
      return await apiRequest("POST", `/api/user/bot/${botId}/stop`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user/bots"] });
      toast({ title: "Bot Stopped", description: "Bot has been stopped" });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (botId: string) => {
      return await apiRequest("DELETE", `/api/user/bot/${botId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user/bots"] });
      toast({ title: "Bot Deleted", description: "Bot has been removed" });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const activeBots = bots?.filter(b => b.status === "running").length || 0;
  const totalBots = bots?.length || 0;

  const copyUserId = () => {
    if (user?.id) {
      navigator.clipboard.writeText(user.id);
      toast({ title: "✓ Copied", description: "User ID copied to clipboard" });
    }
  };

  return (
    <div className="flex-1 p-6 space-y-6 overflow-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, {userLoading ? "..." : user?.username || "User"}
          </p>
        </div>
        <AddBotDialog isPremium={user?.premium || false} />
      </div>

      {/* User ID Card - For Premium Upgrade */}
      {!userLoading && user && (
        <Card className="glassmorphism border-secondary/30 bg-gradient-to-r from-secondary/10 to-primary/10">
          <CardContent className="p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground font-medium mb-2">ID Pengguna Anda</p>
                <p className="text-xs text-muted-foreground mb-3">Berikan ID ini ke admin untuk upgrade ke Premium V2</p>
                <code className="block font-mono text-sm bg-background/50 p-3 rounded border border-border text-primary font-semibold break-all">
                  {user.id}
                </code>
              </div>
              <Button 
                size="icon" 
                className="neon-glow-purple h-12 w-12 flex-shrink-0"
                onClick={copyUserId}
                data-testid="button-copy-user-id"
                title="Copy User ID"
              >
                <Copy className="h-5 w-5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="glassmorphism">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="bg-primary/20 p-3 rounded-lg">
              <Bot className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Bots</p>
              <p className="text-2xl font-bold">{botsLoading ? "-" : totalBots}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="glassmorphism">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="bg-green-500/20 p-3 rounded-lg">
              <Zap className="h-6 w-6 text-green-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Active Bots</p>
              <p className="text-2xl font-bold text-green-400">{botsLoading ? "-" : activeBots}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="glassmorphism">
          <CardContent className="flex items-center gap-4 p-6">
            <div className={`p-3 rounded-lg ${user?.premium ? 'bg-primary/20' : 'bg-muted'}`}>
              <Crown className={`h-6 w-6 ${user?.premium ? 'text-primary' : 'text-muted-foreground'}`} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Status</p>
              <Badge variant={user?.premium ? "default" : "secondary"}>
                {user?.premium ? "Premium V2" : "Free V1"}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bot List */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Your Bots</h2>
        {botsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="glassmorphism">
                <CardHeader>
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="h-3 w-24" />
                </CardHeader>
                <CardContent className="space-y-3">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <div className="flex gap-2">
                    <Skeleton className="h-8 flex-1" />
                    <Skeleton className="h-8 w-8" />
                    <Skeleton className="h-8 w-8" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : bots && bots.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {bots.map((bot) => (
              <BotCard
                key={bot.id}
                bot={bot}
                onRestart={(id) => restartMutation.mutate(id)}
                onStop={(id) => stopMutation.mutate(id)}
                onDelete={(id) => deleteMutation.mutate(id)}
              />
            ))}
          </div>
        ) : (
          <Card className="glassmorphism">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Bot className="h-16 w-16 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Bots Yet</h3>
              <p className="text-muted-foreground text-center mb-4">
                Start by adding your first Telegram bot to get started
              </p>
              <AddBotDialog isPremium={user?.premium || false} />
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const style = {
    "--sidebar-width": "280px",
    "--sidebar-width-icon": "4rem",
  };

  const handleLogout = async () => {
    await apiRequest("POST", "/api/auth/logout");
    window.location.href = "/";
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full bg-background">
        <Sidebar className="border-r border-sidebar-border">
          <SidebarContent className="p-4">
            <div className="flex items-center gap-2 px-2 mb-6">
              <Bot className="h-8 w-8 text-primary" />
              <span className="font-bold text-lg bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                KIFZLDEV
              </span>
            </div>

            <SidebarGroup>
              <SidebarGroupLabel>Menu</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton isActive className="bg-sidebar-accent">
                      <LayoutDashboard className="h-4 w-4" />
                      <span>Dashboard</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <a href="/upgrade" data-testid="link-upgrade">
                        <Crown className="h-4 w-4" />
                        <span>Upgrade to V2</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup className="mt-auto">
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton onClick={handleLogout} data-testid="button-logout">
                      <LogOut className="h-4 w-4" />
                      <span>Logout</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center gap-4 px-6 py-4 border-b border-border bg-card/50">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <div className="flex-1" />
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-muted-foreground" />
            </div>
          </header>
          <DashboardContent />
        </div>
      </div>
    </SidebarProvider>
  );
}
