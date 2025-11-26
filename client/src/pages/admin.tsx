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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
      toast({
        title: "User Upgraded",
        description: "V2 bot has been deployed successfully",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Upgrade Failed",
        description: error.message || "Failed to upgrade user",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    upgradeMutation.mutate({
      userId: request.userId,
      botToken,
      telegramId,
    });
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
          <DialogDescription>
            Deploy V2 Python bot for user ID: {request.userId}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="upgrade-bot-token">Bot Token</Label>
            <Input
              id="upgrade-bot-token"
              placeholder="123456789:ABCdefGHIjklMNOpqrsTUVwxyz"
              value={botToken}
              onChange={(e) => setBotToken(e.target.value)}
              required
              data-testid="input-upgrade-bot-token"
              className="bg-input font-mono text-sm"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="upgrade-telegram-id">Owner Telegram ID</Label>
            <Input
              id="upgrade-telegram-id"
              placeholder="123456789"
              value={telegramId}
              onChange={(e) => setTelegramId(e.target.value)}
              required
              data-testid="input-upgrade-telegram-id"
              className="bg-input font-mono"
            />
          </div>

          <Button
            type="submit"
            className="w-full neon-glow-purple"
            disabled={upgradeMutation.isPending}
            data-testid="button-confirm-upgrade"
          >
            {upgradeMutation.isPending ? "Deploying V2..." : "Deploy V2 Bot"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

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
      toast({
        title: "V2 Bot Deployed",
        description: "Bot V2 successfully activated for user",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Deployment Failed",
        description: error.message || "Failed to deploy V2 bot",
        variant: "destructive",
      });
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
          <DialogDescription>
            Activate premium V2 bot for a user
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="v2-user-id">User ID</Label>
            <Input
              id="v2-user-id"
              placeholder="Paste user ID"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              required
              data-testid="input-v2-user-id"
              className="bg-input font-mono text-sm"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="v2-bot-token">Bot Token</Label>
            <Input
              id="v2-bot-token"
              placeholder="123456789:ABCdefGHIjklMNOpqrsTUVwxyz"
              value={botToken}
              onChange={(e) => setBotToken(e.target.value)}
              required
              data-testid="input-v2-bot-token"
              className="bg-input font-mono text-sm"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="v2-telegram-id">Bot Owner Telegram ID</Label>
            <Input
              id="v2-telegram-id"
              placeholder="123456789"
              value={telegramId}
              onChange={(e) => setTelegramId(e.target.value)}
              required
              data-testid="input-v2-telegram-id"
              className="bg-input font-mono"
            />
          </div>

          <Button
            type="submit"
            className="w-full neon-glow-purple"
            disabled={deployMutation.isPending}
            data-testid="button-confirm-deploy-v2"
          >
            {deployMutation.isPending ? "Deploying..." : "Activate V2 Bot"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function AdminContent() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("overview");

  const { data: users, isLoading: usersLoading } = useQuery<UserType[]>({
    queryKey: ["/api/admin/users"],
  });

  const { data: bots, isLoading: botsLoading } = useQuery<BotType[]>({
    queryKey: ["/api/admin/bots"],
  });

  const { data: requests, isLoading: requestsLoading } = useQuery<UpgradeRequest[]>({
    queryKey: ["/api/admin/upgrade_requests"],
  });

  const rejectMutation = useMutation({
    mutationFn: async (requestId: string) => {
      return await apiRequest("POST", `/api/admin/upgrade_requests/${requestId}/reject`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/upgrade_requests"] });
      toast({ title: "Request Rejected" });
    },
  });

  const stopBotMutation = useMutation({
    mutationFn: async (botId: string) => {
      return await apiRequest("POST", `/api/admin/bot/${botId}/stop`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/bots"] });
      toast({ title: "Bot Stopped" });
    },
  });

  const startBotMutation = useMutation({
    mutationFn: async (botId: string) => {
      return await apiRequest("POST", `/api/admin/bot/${botId}/start`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/bots"] });
      toast({ title: "Bot Started" });
    },
  });

  const totalUsers = users?.length || 0;
  const premiumUsers = users?.filter(u => u.premium).length || 0;
  const totalBots = bots?.length || 0;
  const activeBots = bots?.filter(b => b.status === "running").length || 0;
  const pendingRequests = requests?.filter(r => r.status === "pending").length || 0;

  return (
    <div className="flex-1 p-6 space-y-6 overflow-auto">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Shield className="h-8 w-8 text-primary" />
          Admin Panel
        </h1>
        <p className="text-muted-foreground">Manage users, bots, and upgrade requests</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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
              <p className="text-2xl font-bold text-orange-400">{requestsLoading ? "-" : pendingRequests}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="bg-card border border-border">
          <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
          <TabsTrigger value="users" data-testid="tab-users">Users</TabsTrigger>
          <TabsTrigger value="bots" data-testid="tab-bots">Bots</TabsTrigger>
          <TabsTrigger value="upgrades" data-testid="tab-upgrades">
            Upgrade Requests
            {pendingRequests > 0 && (
              <Badge className="ml-2 bg-orange-500">{pendingRequests}</Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Card className="glassmorphism">
            <CardHeader>
              <CardTitle>Deploy V2 Bot</CardTitle>
              <CardDescription>Activate premium V2 Python bot for users</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Quickly deploy V2 bot by entering user ID, bot token, and Telegram ID</p>
              </div>
              <DeployV2Modal />
            </CardContent>
          </Card>

          <Card className="glassmorphism">
            <CardHeader>
              <CardTitle>System Status</CardTitle>
              <CardDescription>Platform health overview</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">Server Status</span>
                <Badge variant="default" className="bg-green-500/20 text-green-400 border-green-500/50">
                  Online
                </Badge>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">V1 Repository</span>
                <code className="text-xs font-mono text-secondary">kyhosting/Fzl-bot</code>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-muted-foreground">V2 Repository</span>
                <code className="text-xs font-mono text-secondary">kyhosting/Kifzlbot</code>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users">
          <Card className="glassmorphism">
            <CardHeader>
              <CardTitle>All Users</CardTitle>
              <CardDescription>Manage registered users</CardDescription>
            </CardHeader>
            <CardContent>
              {usersLoading ? (
                <div className="space-y-2">
                  {[1, 2, 3].map(i => <Skeleton key={i} className="h-12 w-full" />)}
                </div>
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
        </TabsContent>

        <TabsContent value="bots">
          <Card className="glassmorphism">
            <CardHeader>
              <CardTitle>All Bots</CardTitle>
              <CardDescription>Manage all deployed bots</CardDescription>
            </CardHeader>
            <CardContent>
              {botsLoading ? (
                <div className="space-y-2">
                  {[1, 2, 3].map(i => <Skeleton key={i} className="h-12 w-full" />)}
                </div>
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
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => stopBotMutation.mutate(bot.id)}
                                data-testid={`button-admin-stop-${bot.id}`}
                              >
                                <Square className="h-3 w-3" />
                              </Button>
                            ) : (
                              <Button
                                size="sm"
                                onClick={() => startBotMutation.mutate(bot.id)}
                                data-testid={`button-admin-start-${bot.id}`}
                              >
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
        </TabsContent>

        <TabsContent value="upgrades">
          <Card className="glassmorphism">
            <CardHeader>
              <CardTitle>Upgrade Requests</CardTitle>
              <CardDescription>Pending V2 upgrade requests</CardDescription>
            </CardHeader>
            <CardContent>
              {requestsLoading ? (
                <div className="space-y-2">
                  {[1, 2, 3].map(i => <Skeleton key={i} className="h-12 w-full" />)}
                </div>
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
                                variant="destructive"
                                onClick={() => rejectMutation.mutate(request.id)}
                                data-testid={`button-reject-${request.id}`}
                              >
                                <X className="h-3 w-3 mr-1" />
                                Reject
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
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default function AdminDashboard() {
  const style = {
    "--sidebar-width": "280px",
    "--sidebar-width-icon": "4rem",
  };

  const handleLogout = () => {
    window.location.href = "/";
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full bg-background">
        <Sidebar className="border-r border-sidebar-border">
          <SidebarContent className="p-4">
            <div className="flex items-center gap-2 px-2 mb-6">
              <Shield className="h-8 w-8 text-primary" />
              <span className="font-bold text-lg bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                ADMIN
              </span>
            </div>

            <SidebarGroup>
              <SidebarGroupLabel>Management</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton isActive className="bg-sidebar-accent">
                      <LayoutDashboard className="h-4 w-4" />
                      <span>Dashboard</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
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
          <AdminContent />
        </div>
      </div>
    </SidebarProvider>
  );
}
