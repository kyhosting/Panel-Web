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
import { Server, Bot, Zap, Shield, Cpu, CheckCircle2, Info } from "lucide-react";
import { SiGoogle } from "react-icons/si";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function Landing() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginStep, setLoginStep] = useState<"method" | "email" | "otp">("method");
  const [email, setEmail] = useState("");
  const [telegramId, setTelegramId] = useState("");
  const [otp, setOtp] = useState("");

  const requestOtpMutation = useMutation({
    mutationFn: async (data: { email: string; telegramId: string }) => {
      return await apiRequest("POST", "/api/auth/email/request", data);
    },
    onSuccess: () => {
      setLoginStep("otp");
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

  const closeModal = () => {
    setShowLoginModal(false);
    setLoginStep("method");
    setEmail("");
    setTelegramId("");
    setOtp("");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Fixed Top Menu - Titik Tiga di pojok KANAN atas */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-gradient-to-b from-background via-background to-transparent border-b border-primary/20">
        <div className="flex items-center gap-2">
          <div className="bg-primary/20 p-2 rounded-lg">
            <Bot className="h-5 w-5 text-primary" />
          </div>
          <span className="font-bold text-primary hidden sm:inline">KIFZLDEV</span>
        </div>

        {/* Menu Button Titik Tiga */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-2 hover:bg-primary/10 rounded-lg transition text-muted-foreground hover:text-primary text-2xl"
          data-testid="button-menu-dots"
        >
          {menuOpen ? "✕" : "⋮"}
        </button>
      </div>

      {/* Menu Dropdown - Pojok Kanan Atas */}
      {menuOpen && (
        <div className="fixed top-16 right-4 z-50 w-56 glassmorphism border border-primary/30 rounded-lg shadow-lg overflow-hidden">
          <div className="space-y-1 p-2">
            <Button
              onClick={() => setLocation("/keamanan")}
              variant="ghost"
              className="w-full justify-start text-sm"
              data-testid="menu-keamanan"
            >
              🔒 Keamanan Sistem
            </Button>
            <Button
              onClick={() => setLocation("/tentang")}
              variant="ghost"
              className="w-full justify-start text-sm"
              data-testid="menu-tentang"
            >
              ℹ️ Tentang Pembuatan
            </Button>
            <Button
              onClick={() => setLocation("/dokumentasi")}
              variant="ghost"
              className="w-full justify-start text-sm"
              data-testid="menu-docs"
            >
              📚 Dokumentasi Sistem
            </Button>
            <Button
              onClick={() => {
                setShowLoginModal(true);
                setMenuOpen(false);
              }}
              variant="ghost"
              className="w-full justify-start text-sm"
              data-testid="menu-login"
            >
              🔑 Login
            </Button>
            <Button
              onClick={() => setLocation("/kontak")}
              variant="ghost"
              className="w-full justify-start text-sm"
              data-testid="menu-kontak"
            >
              📧 Kontak Developer
            </Button>
            <div className="border-t border-primary/20 pt-1 mt-1">
              <Button
                onClick={() => setMenuOpen(false)}
                variant="ghost"
                className="w-full justify-start text-sm text-muted-foreground hover:text-primary"
                data-testid="menu-close"
              >
                🏠 Tutup Menu
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section with Neon Gradient */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-50" />
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse" />
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-secondary/20 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center space-y-6 px-4 max-w-4xl mx-auto">
          <div className="space-y-2">
            <h1 className="text-5xl sm:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary animate-pulse">
              KIFZLDEV BOT CLOUD
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Platform hosting bot Telegram modern dengan deployment otomatis, dual version (NodeJS & Python), dan sistem keamanan berlapis
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button
              onClick={() => {
                setShowLoginModal(true);
                setLoginStep("method");
              }}
              className="neon-glow-purple px-8 py-6 text-lg font-semibold"
              size="lg"
              data-testid="button-login-main"
            >
              🔐 Mulai Sekarang
            </Button>
            <Button
              onClick={() => setLocation("/dokumentasi")}
              variant="outline"
              className="border-secondary px-8 py-6 text-lg font-semibold"
              size="lg"
              data-testid="button-docs-main"
            >
              📚 Dokumentasi
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
          ✨ Fitur Unggulan
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition hover:shadow-lg">
            <CardContent className="p-6 space-y-4">
              <div className="bg-primary/20 p-3 rounded-lg w-fit">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Deployment Otomatis</h3>
              <p className="text-muted-foreground text-sm">
                Clone repository GitHub dan deploy bot dalam hitungan detik, tanpa perlu konfigurasi manual
              </p>
            </CardContent>
          </Card>

          <Card className="glassmorphism border-secondary/30 hover:border-secondary/60 transition hover:shadow-lg">
            <CardContent className="p-6 space-y-4">
              <div className="bg-secondary/20 p-3 rounded-lg w-fit">
                <Server className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="text-xl font-bold">Dual Version Bot</h3>
              <p className="text-muted-foreground text-sm">
                V1 gratis (NodeJS) dan V2 premium (Python) dengan fitur advanced dan resource lebih banyak
              </p>
            </CardContent>
          </Card>

          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition hover:shadow-lg">
            <CardContent className="p-6 space-y-4">
              <div className="bg-primary/20 p-3 rounded-lg w-fit">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Aman & Terisolasi</h3>
              <p className="text-muted-foreground text-sm">
                Setiap bot dijalankan dalam container terisolasi dengan enkripsi end-to-end dan monitoring 24/7
              </p>
            </CardContent>
          </Card>

          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition hover:shadow-lg">
            <CardContent className="p-6 space-y-4">
              <div className="bg-primary/20 p-3 rounded-lg w-fit">
                <Cpu className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Auto-Restart</h3>
              <p className="text-muted-foreground text-sm">
                Bot otomatis restart jika crash, dengan tracking PID dan restart count untuk monitoring
              </p>
            </CardContent>
          </Card>

          <Card className="glassmorphism border-secondary/30 hover:border-secondary/60 transition hover:shadow-lg">
            <CardContent className="p-6 space-y-4">
              <div className="bg-secondary/20 p-3 rounded-lg w-fit">
                <Bot className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="text-xl font-bold">Dual Auth System</h3>
              <p className="text-muted-foreground text-sm">
                Login dengan Google OAuth atau Email OTP via Telegram untuk keamanan maksimal
              </p>
            </CardContent>
          </Card>

          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition hover:shadow-lg">
            <CardContent className="p-6 space-y-4">
              <div className="bg-primary/20 p-3 rounded-lg w-fit">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Admin Dashboard</h3>
              <p className="text-muted-foreground text-sm">
                Panel admin profesional dengan sidebar navigation untuk kelola user, bot, dan upgrade request
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6">
        <div className="container mx-auto text-center text-muted-foreground">
          <p className="font-mono">KIFZLDEV BOT CLOUD © 2024 - Powered by KIFZLDEV</p>
        </div>
      </footer>

      {/* Login Modal - Besar dan Prominent */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <Card className="glassmorphism w-full max-w-2xl border-primary/30">
            <div className="flex items-center justify-between p-6 border-b border-primary/20">
              <div>
                <h2 className="text-3xl font-bold">
                  {loginStep === "method" ? "🔐 Login ke KIFZLDEV BOT CLOUD" : loginStep === "email" ? "📧 Login dengan Email" : "🔐 Verifikasi OTP"}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {loginStep === "method"
                    ? "Pilih metode login yang Anda inginkan"
                    : loginStep === "email"
                    ? "Masukkan email dan ID Telegram Anda"
                    : "Masukkan kode 6 digit dari Telegram"}
                </p>
              </div>
              <button
                onClick={closeModal}
                className="text-muted-foreground hover:text-foreground text-2xl"
                data-testid="button-close-modal"
              >
                ✕
              </button>
            </div>

            <CardContent className="p-6">
              {loginStep === "method" ? (
                <div className="grid md:grid-cols-2 gap-4">
                  <Button
                    asChild
                    className="neon-glow-purple h-auto py-6 text-lg flex flex-col items-center justify-center gap-3"
                    data-testid="button-login-google"
                  >
                    <a href="/auth/google">
                      <SiGoogle className="h-6 w-6" />
                      <span>Login dengan Google</span>
                    </a>
                  </Button>

                  <Button
                    onClick={() => setLoginStep("email")}
                    className="neon-glow-cyan h-auto py-6 text-lg flex flex-col items-center justify-center gap-3"
                    variant="outline"
                    data-testid="button-login-email"
                  >
                    <Bot className="h-6 w-6" />
                    <span>Login dengan Email</span>
                  </Button>
                </div>
              ) : loginStep === "email" ? (
                <form onSubmit={handleRequestOtp} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-base">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="nama@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      data-testid="input-email"
                      className="bg-input border-primary/30 h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="telegram-id" className="text-base">ID Telegram</Label>
                    <Input
                      id="telegram-id"
                      type="text"
                      placeholder="123456789"
                      value={telegramId}
                      onChange={(e) => setTelegramId(e.target.value)}
                      required
                      data-testid="input-telegram-id"
                      className="bg-input border-primary/30 h-12 font-mono"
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

                  <div className="flex gap-3 pt-4">
                    <Button
                      type="button"
                      variant="ghost"
                      className="flex-1"
                      onClick={() => setLoginStep("method")}
                      data-testid="button-back"
                    >
                      Kembali
                    </Button>
                    <Button
                      type="submit"
                      className="flex-1 neon-glow-purple"
                      disabled={requestOtpMutation.isPending}
                      data-testid="button-send-otp"
                    >
                      {requestOtpMutation.isPending ? "Mengirim..." : "Kirim Kode OTP"}
                    </Button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} className="space-y-4">
                  <div className="space-y-3">
                    <Label className="text-center block text-base">Kode Verifikasi 6 Digit</Label>
                    <div className="flex justify-center">
                      <InputOTP
                        maxLength={6}
                        value={otp}
                        onChange={setOtp}
                        data-testid="input-otp"
                      >
                        <InputOTPGroup>
                          <InputOTPSlot index={0} className="border-primary/50 text-lg h-12 w-12" />
                          <InputOTPSlot index={1} className="border-primary/50 text-lg h-12 w-12" />
                          <InputOTPSlot index={2} className="border-primary/50 text-lg h-12 w-12" />
                          <InputOTPSlot index={3} className="border-primary/50 text-lg h-12 w-12" />
                          <InputOTPSlot index={4} className="border-primary/50 text-lg h-12 w-12" />
                          <InputOTPSlot index={5} className="border-primary/50 text-lg h-12 w-12" />
                        </InputOTPGroup>
                      </InputOTP>
                    </div>
                    <p className="text-xs text-muted-foreground text-center">
                      Kode dikirim ke ID Telegram: <span className="font-mono text-foreground">{telegramId}</span>
                    </p>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button
                      type="button"
                      variant="ghost"
                      className="flex-1"
                      onClick={() => {
                        setLoginStep("email");
                        setOtp("");
                      }}
                      data-testid="button-back-otp"
                    >
                      Kembali
                    </Button>
                    <Button
                      type="submit"
                      className="flex-1 neon-glow-purple"
                      disabled={verifyOtpMutation.isPending}
                      data-testid="button-verify-otp"
                    >
                      {verifyOtpMutation.isPending ? "Verifikasi..." : "Login Sekarang"}
                    </Button>
                  </div>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
