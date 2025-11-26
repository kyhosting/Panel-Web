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
import { Server, Bot, Zap, Shield, Cpu, CheckCircle2, AlignLeft, X, Info } from "lucide-react";
import { SiGoogle } from "react-icons/si";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function Landing() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [menuOpen, setMenuOpen] = useState(false);
  const [loginMenuOpen, setLoginMenuOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [step, setStep] = useState<"email" | "otp">("email");
  const [email, setEmail] = useState("");
  const [telegramId, setTelegramId] = useState("");
  const [otp, setOtp] = useState("");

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
      {/* Fixed Top Menu - Hamburger di pojok kiri atas */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-gradient-to-b from-background via-background to-transparent">
        <div className="flex items-center gap-2">
          <div className="bg-primary/20 p-2 rounded-lg">
            <Bot className="h-5 w-5 text-primary" />
          </div>
          <span className="font-bold text-primary hidden sm:inline">KIFZLDEV</span>
        </div>

        {/* Hamburger Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-2 hover:bg-primary/10 rounded-lg transition text-muted-foreground hover:text-primary"
          data-testid="button-menu"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <AlignLeft className="h-6 w-6" />}
        </button>
      </div>

      {/* Main Menu Dropdown - Pojok Kiri Atas */}
      {menuOpen && (
        <div className="fixed top-16 left-4 z-50 w-56 glassmorphism border border-primary/30 rounded-lg shadow-lg overflow-hidden">
          <div className="space-y-2 p-4">
            <Button
              onClick={() => setLoginMenuOpen(!loginMenuOpen)}
              className="w-full neon-glow-purple justify-start text-base font-semibold"
              size="lg"
              data-testid="menu-login"
            >
              Login
            </Button>

            <div className="border-t border-primary/20 pt-2 mt-2">
              <Button
                asChild
                variant="ghost"
                className="w-full justify-start text-sm text-muted-foreground hover:text-primary"
                size="sm"
                data-testid="menu-admin"
              >
                <a href="/admin/login">Admin Portal</a>
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Login Method Dropdown - Nested */}
      {loginMenuOpen && (
        <div className="fixed top-32 left-4 z-50 w-56 glassmorphism border border-secondary/30 rounded-lg shadow-lg overflow-hidden">
          <div className="space-y-2 p-4">
            <Button
              asChild
              className="w-full neon-glow-purple justify-start text-base font-semibold"
              size="lg"
              data-testid="login-google"
            >
              <a href="/auth/google">
                <SiGoogle className="mr-2 h-4 w-4" />
                Login dengan Google
              </a>
            </Button>

            <Button
              onClick={() => {
                setShowLoginModal(true);
                setStep("email");
                setMenuOpen(false);
                setLoginMenuOpen(false);
              }}
              className="w-full neon-glow-cyan border-secondary justify-start text-base font-semibold"
              variant="outline"
              size="lg"
              data-testid="login-email"
            >
              <Bot className="mr-2 h-4 w-4" />
              Login dengan Email
            </Button>
          </div>
        </div>
      )}

      {/* Hero Section with Neon Gradient */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/20 opacity-50" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(155,92,255,0.1),transparent_50%)]" />
        
        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 text-center">
          {/* Logo/Title with neon glow */}
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-primary via-purple-400 to-secondary bg-clip-text text-transparent neon-glow-purple">
            KIFZLDEV BOT CLOUD
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto">
            Platform hosting bot Telegram dengan deployment otomatis V1 NodeJS dan V2 Python, serta fitur manajemen canggih
          </p>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="glassmorphism p-6 hover-elevate">
              <Server className="h-12 w-12 text-primary mb-4 mx-auto" />
              <h3 className="text-xl font-semibold mb-2">Deployment Otomatis</h3>
              <p className="text-muted-foreground text-sm">
                Clone, konfigurasi, dan jalankan bot Anda secara otomatis tanpa setup manual
              </p>
            </Card>

            <Card className="glassmorphism p-6 hover-elevate">
              <Zap className="h-12 w-12 text-secondary mb-4 mx-auto" />
              <h3 className="text-xl font-semibold mb-2">Dukungan Dual Version</h3>
              <p className="text-muted-foreground text-sm">
                Mulai dari V1 NodeJS gratis, upgrade ke V2 Python premium dengan fitur lanjutan
              </p>
            </Card>

            <Card className="glassmorphism p-6 hover-elevate">
              <Shield className="h-12 w-12 text-primary mb-4 mx-auto" />
              <h3 className="text-xl font-semibold mb-2">Aman & Terisolasi</h3>
              <p className="text-muted-foreground text-sm">
                Setiap bot berjalan di lingkungan terisolasi dengan auto-restart dan monitoring
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-center mb-12">
            Mengapa Memilih <span className="text-primary">KIFZLDEV</span> BOT CLOUD?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start gap-4">
              <div className="bg-primary/20 p-3 rounded-lg">
                <Cpu className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Manajemen Proses</h3>
                <p className="text-muted-foreground">
                  Auto-restart saat gagal, tracking PID, dan monitoring status real-time
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-secondary/20 p-3 rounded-lg">
                <Bot className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Auto-Inject Konfigurasi</h3>
                <p className="text-muted-foreground">
                  Deteksi cerdas dan injeksi otomatis token bot dan ID Telegram ke file konfigurasi
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-primary/20 p-3 rounded-lg">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">OTP Telegram</h3>
                <p className="text-muted-foreground">
                  Registrasi email aman dengan verifikasi OTP dikirim melalui bot Telegram
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-secondary/20 p-3 rounded-lg">
                <Zap className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Sistem Keepalive</h3>
                <p className="text-muted-foreground">
                  Uptime 24/7 dengan health check otomatis dan recovery sistem
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6">
        <div className="container mx-auto text-center text-muted-foreground">
          <p className="font-mono">KIFZLDEV BOT CLOUD © 2024 - Powered by KIFZLDEV</p>
        </div>
      </footer>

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
