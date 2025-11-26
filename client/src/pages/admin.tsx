import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
  Users, 
  Crown, 
  Shield, 
  LayoutDashboard, 
  LogOut,
  Check,
  X,
  Play,
  Square,
  Zap,
  Copy
} from "lucide-react";
import type { Bot as BotType, User as UserType, UpgradeRequest } from "@shared/schema";

function DeployV2Modal() {
  const [open, setOpen] = useState(false);
  const [userId, setUserId] = useState("");
  const [botToken, setBotToken] = useState("");
  const [telegramId, setTelegramId] = useState("");
  const { toast } = useToast();

  const deployMutation = useMutation({
    mutationFn: async (data: { userId: string; botToken: string; telegramId: string }) => {
      return await apiRequest("POST", "/api/admin/upgrade", data);
    },
    onSuccess: () => {
      setOpen(false);
      setUserId("");
      setBotToken("");
      setTelegramId("");
      queryClient.invalidateQueries({ queryKey: ["/api/admin/bots"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
      toast({ title: "✨ Berhasil!", description: "Bot V2 telah diaktifkan untuk pengguna" });
    },
    onError: (error: any) => {
      toast({ title: "❌ Gagal", description: error.message || "Deployment gagal", variant: "destructive" });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    deployMutation.mutate({ userId, botToken, telegramId });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="neon-glow-purple" size="lg" data-testid="button-deploy-v2-modal">
          <Crown className="h-4 w-4 mr-2" />
          Deploy Bot V2
        </Button>
      </DialogTrigger>
      <DialogContent className="glassmorphism border-primary/30">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Crown className="h-5 w-5 text-primary" />
            Aktifkan Bot V2 Premium
          </DialogTitle>
          <DialogDescription>
            Masukkan ID pengguna, token bot, dan ID Telegram untuk mengaktifkan bot V2
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="v2-user-id">ID Pengguna</Label>
            <Input id="v2-user-id" placeholder="Salin ID pengguna dari tabel" value={userId} onChange={(e) => setUserId(e.target.value)} required data-testid="input-v2-user-id" className="bg-input font-mono text-sm" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="v2-bot-token">Token Bot</Label>
            <Input id="v2-bot-token" placeholder="123456789:ABCdefGHIjklMNOpqrsTUVwxyz" value={botToken} onChange={(e) => setBotToken(e.target.value)} required data-testid="input-v2-bot-token" className="bg-input font-mono text-sm" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="v2-telegram-id">ID Telegram Pemilik Bot</Label>
            <Input id="v2-telegram-id" placeholder="123456789" value={telegramId} onChange={(e) => setTelegramId(e.target.value)} required data-testid="input-v2-telegram-id" className="bg-input font-mono" />
          </div>
          <Button type="submit" className="w-full neon-glow-purple" disabled={deployMutation.isPending} data-testid="button-confirm-deploy-v2">
            {deployMutation.isPending ? "Sedang deploy..." : "Aktifkan V2"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function UpgradeModal({ request, onSuccess }: { request: UpgradeRequest; onSuccess: () => void }) {
  const [open, setOpen] = useState(false);
  const [botToken, setBotToken] = useState("");
  const [telegramId, setTelegramId] = useState("");
  const { toast } = useToast();

  const upgradeMutation = useMutation({
    mutationFn: async (data: { userId: string; botToken: string; telegramId: string }) => {
      return await apiRequest("POST", "/api/admin/upgrade", data);
    },
    onSuccess: () => {
      setOpen(false);
      onSuccess();
      toast({ title: "✨ Berhasil!", description: "Pengguna telah di-upgrade ke V2" });
    },
    onError: (error: any) => {
      toast({ title: "❌ Gagal", description: error.message || "Upgrade gagal", variant: "destructive" });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    upgradeMutation.mutate({ userId: request.userId, botToken, telegramId });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="neon-glow-purple" data-testid={`button-approve-${request.id}`}>
          <Check className="h-3 w-3 mr-1" />
          Setujui
        </Button>
      </DialogTrigger>
      <DialogContent className="glassmorphism border-primary/30">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Crown className="h-5 w-5 text-primary" />
            Upgrade Pengguna ke V2
          </DialogTitle>
          <DialogDescription>
            Deploy bot V2 untuk ID pengguna: {request.userId.slice(0, 8)}...
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="upgrade-bot-token">Token Bot</Label>
            <Input id="upgrade-bot-token" placeholder="123456789:ABCdefGHIjklMNOpqrsTUVwxyz" value={botToken} onChange={(e) => setBotToken(e.target.value)} required data-testid="input-upgrade-bot-token" className="bg-input font-mono text-sm" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="upgrade-telegram-id">ID Telegram Pemilik</Label>
            <Input id="upgrade-telegram-id" placeholder="123456789" value={telegramId} onChange={(e) => setTelegramId(e.target.value)} required data-testid="input-upgrade-telegram-id" className="bg-input font-mono" />
          </div>
          <Button type="submit" className="w-full neon-glow-purple" disabled={upgradeMutation.isPending} data-testid="button-confirm-upgrade">
            {upgradeMutation.isPending ? "Sedang deploy..." : "Deploy Bot V2"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function DashboardOverview({ users, bots, requests, usersLoading }: any) {
  const totalUsers = users?.length || 0;
  const premiumUsers = users?.filter((u: UserType) => u.premium).length || 0;
  const totalBots = bots?.length || 0;
  const activeBots = bots?.filter((b: BotType) => b.status === "running").length || 0;
  const pendingRequests = requests?.filter((r: UpgradeRequest) => r.status === "pending").length || 0;

  return (
    <div className="p-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold flex items-center gap-3">
          <div className="bg-primary/20 p-2 rounded-lg">
            <LayoutDashboard className="h-8 w-8 text-primary" />
          </div>
          Dasbor Platform
        </h1>
        <p className="text-muted-foreground text-lg">Pantau kesehatan dan statistik platform Anda</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="glassmorphism hover-elevate border-primary/20">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="bg-primary/20 p-3 rounded-lg">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Total Pengguna</p>
              <p className="text-3xl font-bold">{usersLoading ? "..." : totalUsers}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="glassmorphism hover-elevate border-secondary/20">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="bg-secondary/20 p-3 rounded-lg">
              <Crown className="h-6 w-6 text-secondary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Pengguna Premium</p>
              <p className="text-3xl font-bold text-secondary">{usersLoading ? "..." : premiumUsers}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="glassmorphism hover-elevate border-green-500/20">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="bg-green-500/20 p-3 rounded-lg">
              <Bot className="h-6 w-6 text-green-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Bot Aktif</p>
              <p className="text-3xl font-bold text-green-400">{activeBots}/{totalBots}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="glassmorphism hover-elevate border-orange-500/20">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="bg-orange-500/20 p-3 rounded-lg">
              <Zap className="h-6 w-6 text-orange-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Permintaan Pending</p>
              <p className="text-3xl font-bold text-orange-400">{pendingRequests}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function UsersSection() {
  const { data: users, isLoading } = useQuery<UserType[]>({ queryKey: ["/api/admin/users"] });
  const { toast } = useToast();

  const copyUserId = (id: string) => {
    navigator.clipboard.writeText(id);
    toast({ title: "✓ Copied", description: "User ID copied to clipboard" });
  };

  return (
    <div className="p-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold flex items-center gap-3">
          <div className="bg-primary/20 p-2 rounded-lg">
            <Users className="h-8 w-8 text-primary" />
          </div>
          Kelola Pengguna
        </h1>
        <p className="text-muted-foreground text-lg">Lihat semua pengguna terdaftar di platform</p>
      </div>

      <Card className="glassmorphism">
        <CardContent className="p-6">
          {isLoading ? (
            <div className="space-y-2">{[1, 2, 3].map(i => <Skeleton key={i} className="h-12 w-full" />)}</div>
          ) : users && users.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="font-semibold">ID Pengguna</TableHead>
                    <TableHead className="font-semibold">Nama Pengguna</TableHead>
                    <TableHead className="font-semibold">Email</TableHead>
                    <TableHead className="font-semibold">ID Telegram</TableHead>
                    <TableHead className="font-semibold">Status</TableHead>
                    <TableHead className="font-semibold">Bergabung</TableHead>
                    <TableHead className="font-semibold text-center">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id} className="border-border hover:bg-card/50 transition" data-testid={`row-user-${user.id}`}>
                      <TableCell className="font-mono text-xs text-primary font-semibold break-all max-w-xs">{user.id}</TableCell>
                      <TableCell className="font-medium">{user.username}</TableCell>
                      <TableCell className="font-mono text-sm">{user.email || "-"}</TableCell>
                      <TableCell className="font-mono text-sm">{user.telegramId || "-"}</TableCell>
                      <TableCell>
                        <Badge variant={user.premium ? "default" : "secondary"} className="font-medium">
                          {user.premium ? "🌟 Premium" : "Gratis"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        {new Date(user.createdAt).toLocaleDateString("id-ID")}
                      </TableCell>
                      <TableCell className="text-center">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8"
                          onClick={() => copyUserId(user.id)}
                          data-testid={`button-copy-user-id-${user.id}`}
                          title="Copy User ID"
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <p className="text-center py-12 text-muted-foreground">Belum ada pengguna</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function BotsSection() {
  const { data: bots, isLoading } = useQuery<BotType[]>({ queryKey: ["/api/admin/bots"] });
  const { toast } = useToast();

  const stopBotMutation = useMutation({
    mutationFn: async (botId: string) => await apiRequest("POST", `/api/admin/bot/${botId}/stop`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/bots"] });
      toast({ title: "✓ Bot dihentikan" });
    },
  });

  const startBotMutation = useMutation({
    mutationFn: async (botId: string) => await apiRequest("POST", `/api/admin/bot/${botId}/start`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/bots"] });
      toast({ title: "✓ Bot dijalankan" });
    },
  });

  const deleteBotMutation = useMutation({
    mutationFn: async (botId: string) => await apiRequest("DELETE", `/api/admin/bot/${botId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/bots"] });
      toast({ title: "✓ Bot dihapus" });
    },
  });

  return (
    <div className="p-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold flex items-center gap-3">
          <div className="bg-primary/20 p-2 rounded-lg">
            <Bot className="h-8 w-8 text-primary" />
          </div>
          Kelola Bot
        </h1>
        <p className="text-muted-foreground text-lg">Pantau dan kontrol semua bot yang sedang berjalan</p>
      </div>

      <Card className="glassmorphism">
        <CardContent className="p-6">
          {isLoading ? (
            <div className="space-y-2">{[1, 2, 3].map(i => <Skeleton key={i} className="h-12 w-full" />)}</div>
          ) : bots && bots.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="font-semibold">Nama Bot</TableHead>
                  <TableHead className="font-semibold">ID Pengguna</TableHead>
                  <TableHead className="font-semibold">Versi</TableHead>
                  <TableHead className="font-semibold">Status</TableHead>
                  <TableHead className="font-semibold">Restart</TableHead>
                  <TableHead className="font-semibold">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bots.map((bot) => (
                  <TableRow key={bot.id} className="border-border hover:bg-card/50 transition" data-testid={`row-bot-${bot.id}`}>
                    <TableCell className="font-medium">{bot.botName}</TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">{bot.userId.slice(0, 8)}...</TableCell>
                    <TableCell>
                      <Badge variant={bot.version === 2 ? "default" : "secondary"}>
                        V{bot.version}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={bot.status === "running" ? "default" : bot.status === "error" ? "destructive" : "secondary"}
                        className={bot.status === "running" ? "bg-green-500/20 text-green-400 border-green-500/50" : ""}
                      >
                        {bot.status === "running" ? "🟢 Berjalan" : bot.status === "error" ? "🔴 Error" : "⏸️ Terhenti"}
                      </Badge>
                    </TableCell>
                    <TableCell className={bot.restartCount > 5 ? "text-orange-400 font-semibold" : ""}>
                      {bot.restartCount}x
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {bot.status === "running" ? (
                          <Button size="sm" variant="outline" onClick={() => stopBotMutation.mutate(bot.id)} data-testid={`button-admin-stop-${bot.id}`} title="Hentikan bot">
                            <Square className="h-4 w-4" />
                          </Button>
                        ) : (
                          <Button size="sm" onClick={() => startBotMutation.mutate(bot.id)} data-testid={`button-admin-start-${bot.id}`} title="Jalankan bot">
                            <Play className="h-4 w-4" />
                          </Button>
                        )}
                        <Button size="sm" variant="destructive" onClick={() => deleteBotMutation.mutate(bot.id)} data-testid={`button-admin-delete-${bot.id}`} title="Hapus bot" disabled={deleteBotMutation.isPending}>
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="text-center py-12 text-muted-foreground">Belum ada bot</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function DeployV2Section() {
  return (
    <div className="p-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold flex items-center gap-3">
          <div className="bg-primary/20 p-2 rounded-lg">
            <Crown className="h-8 w-8 text-primary" />
          </div>
          Deploy Bot V2
        </h1>
        <p className="text-muted-foreground text-lg">Aktifkan bot premium V2 untuk pengguna</p>
      </div>

      <Card className="glassmorphism max-w-2xl">
        <CardHeader>
          <CardTitle>🚀 Aktifkan Bot V2 Premium</CardTitle>
          <CardDescription>Masukkan informasi pengguna dan bot untuk deployment V2</CardDescription>
        </CardHeader>
        <CardContent>
          <DeployV2Modal />
        </CardContent>
      </Card>
    </div>
  );
}

function UpgradeRequestsSection() {
  const { data: requests, isLoading } = useQuery<UpgradeRequest[]>({ queryKey: ["/api/admin/upgrade_requests"] });
  const { toast } = useToast();

  const rejectMutation = useMutation({
    mutationFn: async (requestId: string) => await apiRequest("POST", `/api/admin/upgrade_requests/${requestId}/reject`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/upgrade_requests"] });
      toast({ title: "✓ Permintaan ditolak" });
    },
  });

  return (
    <div className="p-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold flex items-center gap-3">
          <div className="bg-primary/20 p-2 rounded-lg">
            <Zap className="h-8 w-8 text-primary" />
          </div>
          Permintaan Upgrade
        </h1>
        <p className="text-muted-foreground text-lg">Kelola permintaan upgrade V2 dari pengguna</p>
      </div>

      <Card className="glassmorphism">
        <CardContent className="p-6">
          {isLoading ? (
            <div className="space-y-2">{[1, 2, 3].map(i => <Skeleton key={i} className="h-12 w-full" />)}</div>
          ) : requests && requests.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="font-semibold">ID Permintaan</TableHead>
                  <TableHead className="font-semibold">ID Pengguna</TableHead>
                  <TableHead className="font-semibold">Status</TableHead>
                  <TableHead className="font-semibold">Tanggal</TableHead>
                  <TableHead className="font-semibold">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {requests.map((request) => (
                  <TableRow key={request.id} className="border-border hover:bg-card/50 transition" data-testid={`row-request-${request.id}`}>
                    <TableCell className="font-mono text-xs text-muted-foreground">{request.id.slice(0, 8)}...</TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">{request.userId.slice(0, 8)}...</TableCell>
                    <TableCell>
                      <Badge 
                        variant={request.status === "pending" ? "secondary" : request.status === "approved" ? "default" : "destructive"}
                        className={request.status === "pending" ? "bg-orange-500/20 text-orange-400 border-orange-500/50" : ""}
                      >
                        {request.status === "pending" ? "⏳ Menunggu" : request.status === "approved" ? "✓ Disetujui" : "✗ Ditolak"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {new Date(request.createdAt).toLocaleDateString("id-ID")}
                    </TableCell>
                    <TableCell>
                      {request.status === "pending" && (
                        <div className="flex gap-2">
                          <UpgradeModal 
                            request={request} 
                            onSuccess={() => {
                              queryClient.invalidateQueries({ queryKey: ["/api/admin/upgrade_requests"] });
                              queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
                              queryClient.invalidateQueries({ queryKey: ["/api/admin/bots"] });
                            }}
                          />
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => rejectMutation.mutate(request.id)}
                            data-testid={`button-reject-${request.id}`}
                            title="Tolak permintaan"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="text-center py-12 text-muted-foreground">Tidak ada permintaan upgrade</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function AdminPanel() {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const { data: users, isLoading: usersLoading } = useQuery<UserType[]>({ queryKey: ["/api/admin/users"] });
  const { data: bots } = useQuery<BotType[]>({ queryKey: ["/api/admin/bots"] });
  const { data: requests } = useQuery<UpgradeRequest[]>({ queryKey: ["/api/admin/upgrade_requests"] });

  const handleLogout = () => {
    apiRequest("POST", "/api/auth/logout");
    setLocation("/");
  };

  const menuItems = [
    { id: "dashboard", label: "Dasbor", icon: LayoutDashboard },
    { id: "users", label: "Pengguna", icon: Users },
    { id: "bots", label: "Bot", icon: Bot },
    { id: "deploy-v2", label: "Deploy V2", icon: Crown },
    { id: "upgrades", label: "Upgrade", icon: Zap },
  ];

  return (
    <SidebarProvider style={{ "--sidebar-width": "16rem" } as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <Sidebar className="border-r border-border">
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="text-lg font-bold py-3">🛡️ Admin Panel</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menuItems.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton 
                        onClick={() => setActiveSection(item.id)}
                        isActive={activeSection === item.id}
                        data-testid={`button-admin-menu-${item.id}`}
                        className="text-base font-medium"
                      >
                        <item.icon className="h-5 w-5" />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup className="mt-auto border-t border-border pt-4">
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton onClick={handleLogout} data-testid="button-admin-logout" className="text-base font-medium text-red-400 hover:text-red-500">
                      <LogOut className="h-5 w-5" />
                      <span>Keluar Admin</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center gap-4 px-6 py-4 border-b border-border bg-card/50 backdrop-blur">
            <SidebarTrigger data-testid="button-admin-sidebar-toggle" />
            <div className="flex-1" />
            <Badge variant="default" className="bg-red-500/20 text-red-400 border-red-500/50 text-sm font-semibold px-3 py-1">
              🔐 Mode Admin
            </Badge>
          </header>
          
          <main className="flex-1 overflow-auto bg-gradient-to-br from-background via-background to-primary/5">
            {activeSection === "dashboard" && <DashboardOverview users={users} bots={bots} requests={requests} usersLoading={usersLoading} />}
            {activeSection === "users" && <UsersSection />}
            {activeSection === "bots" && <BotsSection />}
            {activeSection === "deploy-v2" && <DeployV2Section />}
            {activeSection === "upgrades" && <UpgradeRequestsSection />}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

export default AdminPanel;
