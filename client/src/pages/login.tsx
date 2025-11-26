import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { SiGoogle } from "react-icons/si";
import { Bot, Info, Shield, Zap, Lock, BarChart3, GitBranch, Cpu, Menu } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

export default function Login() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [step, setStep] = useState<"email" | "otp">("email");
  const [email, setEmail] = useState("");
  const [telegramId, setTelegramId] = useState("");
  const [otp, setOtp] = useState("");
  const [showLoginModal, setShowLoginModal] = useState(false);

  const requestOtpMutation = useMutation({
    mutationFn: async (data: { email: string; telegramId: string }) => {
      return await apiRequest("POST", "/api/auth/email/request", data);
    },
    onSuccess: () => {
      setStep("otp");
      toast({ title: "✓ Kode OTP Terkirim", description: "Cek Telegram untuk kode verifikasi 6 digit" });
    },
    onError: (error: any) => {
      toast({ title: "❌ Gagal", description: error.message || "Gagal mengirim OTP", variant: "destructive" });
    },
  });

  const verifyOtpMutation = useMutation({
    mutationFn: async (data: { email: string; otp: string }) => {
      return await apiRequest("POST", "/api/auth/email/verify", data);
    },
    onSuccess: () => {
      toast({ title: "✨ Berhasil Login", description: "Selamat datang di KIFZLDEV BOT CLOUD" });
      setLocation("/dashboard");
    },
    onError: (error: any) => {
      toast({ title: "❌ Verifikasi Gagal", description: error.message || "OTP tidak valid atau kadaluarsa", variant: "destructive" });
      setOtp("");
    },
  });

  const handleRequestOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !telegramId) {
      toast({ title: "⚠️ Data Tidak Lengkap", description: "Masukkan email dan ID Telegram", variant: "destructive" });
      return;
    }
    requestOtpMutation.mutate({ email, telegramId });
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) {
      toast({ title: "⚠️ OTP Tidak Lengkap", description: "Masukkan kode 6 digit", variant: "destructive" });
      return;
    }
    verifyOtpMutation.mutate({ email, otp });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10 opacity-50" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(155,92,255,0.08),transparent_70%)]" />

      {/* Header dengan Hamburger Menu */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-background/80 to-transparent backdrop-blur-sm border-b border-primary/10 p-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <div className="bg-primary/20 p-2 rounded-lg">
              <Bot className="h-5 w-5 text-primary" />
            </div>
            <span className="font-bold text-sm text-primary">KIFZLDEV</span>
          </div>

          <DropdownMenu>
            <button
              className="p-2 hover:bg-primary/10 rounded-lg transition text-muted-foreground hover:text-primary"
              data-testid="button-menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <DropdownMenuContent align="end" className="glassmorphism border-primary/30 w-48">
              <DropdownMenuItem
                asChild
                className="cursor-pointer"
                data-testid="menu-item-google"
              >
                <a href="/auth/google" className="flex items-center gap-2 py-2 px-4">
                  <SiGoogle className="h-4 w-4" />
                  <span>Login dengan Google</span>
                </a>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  setShowLoginModal(true);
                  setStep("email");
                }}
                className="cursor-pointer"
                data-testid="menu-item-email"
              >
                <Bot className="h-4 w-4 mr-2" />
                <span>Login dengan Email</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-primary/20" />
              <DropdownMenuItem asChild className="cursor-pointer">
                <a href="/admin/login" className="text-muted-foreground text-xs py-2 px-4">
                  Admin Portal
                </a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Main Content */}
      <div className="min-h-screen flex flex-col lg:flex-row items-center justify-center p-6 pt-24">
        {/* Left Sidebar - Features */}
        <div className="w-full lg:w-64 lg:pr-12 space-y-8 mb-12 lg:mb-0">
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-primary flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Fitur Unggulan
            </h2>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-secondary">
                  <Zap className="h-4 w-4" />
                  <span className="font-semibold text-sm">Deployment Otomatis</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">Clone, konfigurasi, dan jalankan bot tanpa setup manual</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-secondary">
                  <GitBranch className="h-4 w-4" />
                  <span className="font-semibold text-sm">Dukungan Dual Version</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">Mulai dari V1 NodeJS gratis, upgrade ke V2 Python premium</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-secondary">
                  <Cpu className="h-4 w-4" />
                  <span className="font-semibold text-sm">Auto-Restart</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">Bot otomatis restart jika terjadi error</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-secondary">
                  <Lock className="h-4 w-4" />
                  <span className="font-semibold text-sm">Aman & Terpercaya</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">Autentikasi OAuth + OTP via Telegram</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-secondary">
                  <BarChart3 className="h-4 w-4" />
                  <span className="font-semibold text-sm">Kontrol Penuh</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">Kelola, pantau, dan kontrol semua bot dengan mudah</p>
              </div>
            </div>
          </div>
        </div>

        {/* Center Content */}
        <div className="w-full max-w-2xl space-y-12 relative z-10">
          {/* Hero Title */}
          <div className="text-center space-y-6">
            <div className="inline-block">
              <div className="text-5xl md:text-6xl font-black bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent drop-shadow-lg">
                KIFZLDEV BOT
              </div>
              <div className="text-5xl md:text-6xl font-black bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent drop-shadow-lg -mt-2">
                CLOUD
              </div>
            </div>
            <p className="text-lg md:text-xl text-muted-foreground font-light max-w-xl mx-auto">
              Platform hosting bot Telegram dengan deployment otomatis V1 NodeJS dan V2 Python, serta fitur manajemen canggih
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="glassmorphism border-primary/30 hover-elevate group">
              <CardContent className="p-6 text-center space-y-4">
                <div className="flex justify-center">
                  <div className="bg-primary/20 p-3 rounded-lg group-hover:scale-110 transition">
                    <Zap className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Deployment Otomatis</h3>
                  <p className="text-sm text-muted-foreground">Clone, konfigurasi, dan jalankan bot Anda tanpa perlu setup manual</p>
                </div>
              </CardContent>
            </Card>

            <Card className="glassmorphism border-secondary/30 hover-elevate group">
              <CardContent className="p-6 text-center space-y-4">
                <div className="flex justify-center">
                  <div className="bg-secondary/20 p-3 rounded-lg group-hover:scale-110 transition">
                    <Cpu className="h-8 w-8 text-secondary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Dukungan Dual Version</h3>
                  <p className="text-sm text-muted-foreground">Mulai dari V1 NodeJS gratis, upgrade ke V2 Python premium kapan saja</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Call to Action */}
          <div className="text-center pt-8">
            <p className="text-muted-foreground">
              Klik tombol menu <span className="text-primary font-semibold">⋯</span> di atas untuk mulai login
            </p>
          </div>
        </div>
      </div>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <Card className="glassmorphism w-full max-w-md border-primary/30">
            <div className="flex items-center justify-between p-6 border-b border-primary/20">
              <div>
                <h2 className="text-2xl font-bold">
                  {step === "email" ? "Login dengan Email" : "Verifikasi OTP"}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {step === "email"
                    ? "Masukkan email dan ID Telegram Anda"
                    : "Masukkan kode 6 digit dari Telegram"}
                </p>
              </div>
              <button
                onClick={() => {
                  setShowLoginModal(false);
                  setStep("email");
                  setEmail("");
                  setTelegramId("");
                  setOtp("");
                }}
                className="text-muted-foreground hover:text-foreground text-2xl"
                data-testid="button-close-modal"
              >
                ✕
              </button>
            </div>

            <CardContent className="space-y-6 p-6">
              {step === "email" ? (
                <form onSubmit={handleRequestOtp} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="nama@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      data-testid="input-email"
                      className="bg-input border-primary/30"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="telegram-id">ID Telegram</Label>
                    <Input
                      id="telegram-id"
                      type="text"
                      placeholder="123456789"
                      value={telegramId}
                      onChange={(e) => setTelegramId(e.target.value)}
                      required
                      data-testid="input-telegram-id"
                      className="bg-input border-primary/30 font-mono"
                    />
                    <Alert className="bg-primary/10 border-primary/30">
                      <Info className="h-4 w-4" />
                      <AlertDescription className="text-xs">
                        Dapatkan ID Telegram dari{" "}
                        <a
                          href="https://t.me/userinfobot"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-secondary hover:underline font-semibold"
                        >
                          @userinfobot
                        </a>
                      </AlertDescription>
                    </Alert>
                  </div>

                  <Button
                    type="submit"
                    className="w-full neon-glow-purple"
                    disabled={requestOtpMutation.isPending}
                    data-testid="button-send-otp"
                  >
                    {requestOtpMutation.isPending ? "Mengirim..." : "Kirim Kode OTP"}
                  </Button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} className="space-y-4">
                  <div className="space-y-3">
                    <Label className="text-center block">Kode Verifikasi 6 Digit</Label>
                    <div className="flex justify-center">
                      <InputOTP
                        maxLength={6}
                        value={otp}
                        onChange={setOtp}
                        data-testid="input-otp"
                      >
                        <InputOTPGroup>
                          <InputOTPSlot index={0} className="border-primary/50 text-lg" />
                          <InputOTPSlot index={1} className="border-primary/50 text-lg" />
                          <InputOTPSlot index={2} className="border-primary/50 text-lg" />
                          <InputOTPSlot index={3} className="border-primary/50 text-lg" />
                          <InputOTPSlot index={4} className="border-primary/50 text-lg" />
                          <InputOTPSlot index={5} className="border-primary/50 text-lg" />
                        </InputOTPGroup>
                      </InputOTP>
                    </div>
                    <p className="text-xs text-muted-foreground text-center">
                      Kode dikirim ke ID Telegram: <span className="font-mono text-foreground">{telegramId}</span>
                    </p>
                  </div>

                  <Button
                    type="submit"
                    className="w-full neon-glow-purple"
                    disabled={verifyOtpMutation.isPending}
                    data-testid="button-verify-otp"
                  >
                    {verifyOtpMutation.isPending ? "Verifikasi..." : "Login Sekarang"}
                  </Button>

                  <Button
                    type="button"
                    variant="ghost"
                    className="w-full"
                    onClick={() => {
                      setStep("email");
                      setOtp("");
                    }}
                    data-testid="button-back"
                  >
                    Kembali
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
