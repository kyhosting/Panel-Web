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
  Zap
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
      toast({ title: "V2 Bot Deployed", description: "Bot V2 successfully activated" });
    },
    onError: (error: any) => {
      toast({ title: "Failed", description: error.message || "Deployment failed", variant: "destructive" });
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
          Deploy V2 Bot
        </Button>
      </DialogTrigger>
      <DialogContent className="glassmorphism border-primary/30">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary" />
            Deploy V2 Python Bot
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="v2-user-id">User ID</Label>
            <Input id="v2-user-id" placeholder="Paste user ID" value={userId} onChange={(e) => setUserId(e.target.value)} required data-testid="input-v2-user-id" className="bg-input font-mono text-sm" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="v2-bot-token">Bot Token</Label>
            <Input id="v2-bot-token" placeholder="123456789:ABCdefGHIjklMNOpqrsTUVwxyz" value={botToken} onChange={(e) => setBotToken(e.target.value)} required data-testid="input-v2-bot-token" className="bg-input font-mono text-sm" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="v2-telegram-id">Bot Owner Telegram ID</Label>
            <Input id="v2-telegram-id" placeholder="123456789" value={telegramId} onChange={(e) => setTelegramId(e.target.value)} required data-testid="input-v2-telegram-id" className="bg-input font-mono" />
          </div>
          <Button type="submit" className="w-full neon-glow-purple" disabled={deployMutation.isPending} data-testid="button-confirm-deploy-v2">
            {deployMutation.isPending ? "Deploying..." : "Activate V2 Bot"}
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
      toast({ title: "User Upgraded", description: "V2 bot deployed successfully" });
    },
    onError: (error: any) => {
      toast({ title: "Upgrade Failed", description: error.message || "Failed to upgrade user", variant: "destructive" });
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
          Approve
        </Button>
      </DialogTrigger>
      <DialogContent className="glassmorphism border-primary/30">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Crown className="h-5 w-5 text-primary" />
            Upgrade User to V2
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="upgrade-bot-token">Bot Token</Label>
            <Input id="upgrade-bot-token" placeholder="123456789:ABCdefGHIjklMNOpqrsTUVwxyz" value={botToken} onChange={(e) => setBotToken(e.target.value)} required data-testid="input-upgrade-bot-token" className="bg-input font-mono text-sm" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="upgrade-telegram-id">Owner Telegram ID</Label>
            <Input id="upgrade-telegram-id" placeholder="123456789" value={telegramId} onChange={(e) => setTelegramId(e.target.value)} required data-testid="input-upgrade-telegram-id" className="bg-input font-mono" />
          </div>
          <Button type="submit" className="w-full neon-glow-purple" disabled={upgradeMutation.isPending} data-testid="button-confirm-upgrade">
            {upgradeMutation.isPending ? "Deploying V2..." : "Deploy V2 Bot"}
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
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <LayoutDashboard className="h-8 w-8 text-primary" />
          Dashboard
        </h1>
        <p className="text-muted-foreground">Platform overview</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="glassmorphism">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="bg-primary/20 p-3 rounded-lg">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Users</p>
              <p className="text-2xl font-bold">{usersLoading ? "-" : totalUsers}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="glassmorphism">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="bg-secondary/20 p-3 rounded-lg">
              <Crown className="h-6 w-6 text-secondary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Premium Users</p>
              <p className="text-2xl font-bold text-secondary">{usersLoading ? "-" : premiumUsers}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="glassmorphism">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="bg-green-500/20 p-3 rounded-lg">
              <Bot className="h-6 w-6 text-green-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Active Bots</p>
              <p className="text-2xl font-bold text-green-400">{activeBots}/{totalBots}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="glassmorphism">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="bg-orange-500/20 p-3 rounded-lg">
              <Zap className="h-6 w-6 text-orange-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Pending Upgrades</p>
              <p className="text-2xl font-bold text-orange-400">{pendingRequests}</p>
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

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Users className="h-8 w-8 text-primary" />
          All Users
        </h1>
        <p className="text-muted-foreground">Manage registered users</p>
      </div>

      <Card className="glassmorphism">
        <CardContent className="p-6">
          {isLoading ? (
            <div className="space-y-2">{[1, 2, 3].map(i => <Skeleton key={i} className="h-12 w-full" />)}</div>
          ) : users && users.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead>User</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Telegram ID</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id} className="border-border" data-testid={`row-user-${user.id}`}>
                    <TableCell className="font-medium">{user.username}</TableCell>
                    <TableCell className="font-mono text-sm">{user.email || "-"}</TableCell>
                    <TableCell className="font-mono text-sm">{user.telegramId || "-"}</TableCell>
                    <TableCell>
                      <Badge variant={user.premium ? "default" : "secondary"}>
                        {user.premium ? "Premium" : "Free"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="text-center py-8 text-muted-foreground">No users found</p>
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
      toast({ title: "Bot Stopped" });
    },
  });

  const startBotMutation = useMutation({
    mutationFn: async (botId: string) => await apiRequest("POST", `/api/admin/bot/${botId}/start`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/bots"] });
      toast({ title: "Bot Started" });
    },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Bot className="h-8 w-8 text-primary" />
          All Bots
        </h1>
        <p className="text-muted-foreground">Manage deployed bots</p>
      </div>

      <Card className="glassmorphism">
        <CardContent className="p-6">
          {isLoading ? (
            <div className="space-y-2">{[1, 2, 3].map(i => <Skeleton key={i} className="h-12 w-full" />)}</div>
          ) : bots && bots.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead>Bot Name</TableHead>
                  <TableHead>User ID</TableHead>
                  <TableHead>Version</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Restarts</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bots.map((bot) => (
                  <TableRow key={bot.id} className="border-border" data-testid={`row-bot-${bot.id}`}>
                    <TableCell className="font-medium">{bot.botName}</TableCell>
                    <TableCell className="font-mono text-xs">{bot.userId.slice(0, 8)}...</TableCell>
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
                        {bot.status}
                      </Badge>
                    </TableCell>
                    <TableCell className={bot.restartCount > 5 ? "text-orange-400" : ""}>
                      {bot.restartCount}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {bot.status === "running" ? (
                          <Button size="sm" variant="outline" onClick={() => stopBotMutation.mutate(bot.id)} data-testid={`button-admin-stop-${bot.id}`}>
                            <Square className="h-3 w-3" />
                          </Button>
                        ) : (
                          <Button size="sm" onClick={() => startBotMutation.mutate(bot.id)} data-testid={`button-admin-start-${bot.id}`}>
                            <Play className="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="text-center py-8 text-muted-foreground">No bots found</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function DeployV2Section() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Crown className="h-8 w-8 text-primary" />
          Deploy V2 Bot
        </h1>
        <p className="text-muted-foreground">Activate premium V2 Python bot for users</p>
      </div>

      <Card className="glassmorphism max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Quick Deploy V2</CardTitle>
          <CardDescription>Enter user ID, bot token, and Telegram ID</CardDescription>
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
      toast({ title: "Request Rejected" });
    },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Zap className="h-8 w-8 text-primary" />
          Upgrade Requests
        </h1>
        <p className="text-muted-foreground">Manage V2 upgrade requests</p>
      </div>

      <Card className="glassmorphism">
        <CardContent className="p-6">
          {isLoading ? (
            <div className="space-y-2">{[1, 2, 3].map(i => <Skeleton key={i} className="h-12 w-full" />)}</div>
          ) : requests && requests.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead>Request ID</TableHead>
                  <TableHead>User ID</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Requested</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {requests.map((request) => (
                  <TableRow key={request.id} className="border-border" data-testid={`row-request-${request.id}`}>
                    <TableCell className="font-mono text-xs">{request.id.slice(0, 8)}...</TableCell>
                    <TableCell className="font-mono text-xs">{request.userId.slice(0, 8)}...</TableCell>
                    <TableCell>
                      <Badge 
                        variant={request.status === "pending" ? "secondary" : request.status === "approved" ? "default" : "destructive"}
                        className={request.status === "pending" ? "bg-orange-500/20 text-orange-400 border-orange-500/50" : ""}
                      >
                        {request.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {new Date(request.createdAt).toLocaleDateString()}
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
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="text-center py-8 text-muted-foreground">No upgrade requests</p>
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
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "users", label: "Users", icon: Users },
    { id: "bots", label: "Bots", icon: Bot },
    { id: "deploy-v2", label: "Deploy V2", icon: Crown },
    { id: "upgrades", label: "Upgrade Requests", icon: Zap },
  ];

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        <Sidebar>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Admin Panel</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menuItems.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton 
                        onClick={() => setActiveSection(item.id)}
                        isActive={activeSection === item.id}
                        data-testid={`button-admin-menu-${item.id}`}
                      >
                        <item.icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup className="mt-auto">
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton onClick={handleLogout} data-testid="button-admin-logout">
                      <LogOut className="h-4 w-4" />
                      <span>Exit Admin</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center gap-4 px-6 py-4 border-b border-border bg-card/50">
            <SidebarTrigger data-testid="button-admin-sidebar-toggle" />
            <div className="flex-1" />
            <Badge variant="default" className="bg-red-500/20 text-red-400 border-red-500/50">
              Admin Mode
            </Badge>
          </header>
          
          <main className="flex-1 overflow-auto">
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
