import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { SiGoogle } from "react-icons/si";
import { Bot, Info, Shield, Zap, Lock, BarChart3, GitBranch, Cpu } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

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

      {/* Left Sidebar - Features */}
      <div className="fixed left-0 top-0 w-64 h-screen border-r border-primary/20 bg-card/30 backdrop-blur-sm p-8 flex flex-col justify-between overflow-hidden hidden lg:flex">
        <div className="space-y-8">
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

        <div className="pt-8 border-t border-border">
          <p className="text-xs text-muted-foreground text-center">
            Hosting bot Telegram terpercaya di Indonesia
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="min-h-screen flex items-center justify-center p-6 lg:ml-64">
        <div className="w-full max-w-2xl space-y-12 relative z-10">
          {/* Header */}
          <div className="text-center space-y-6">
            <div className="inline-block">
              <div className="text-5xl md:text-6xl font-black bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent drop-shadow-lg">
                KIFZLDEV BOT
              </div>
              <div className="text-5xl md:text-6xl font-black bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent drop-shadow-lg -mt-2">
                CLOUD
              </div>
            </div>
            <p className="text-lg md:text-xl text-muted-foreground font-light">
              Platform hosting bot Telegram dengan deployment otomatis V1 NodeJS dan V2 Python
            </p>
          </div>

          {/* Login Buttons */}
          <div className="grid md:grid-cols-2 gap-4 max-w-lg mx-auto">
            <Button
              asChild
              size="lg"
              className="neon-glow-purple h-14 text-base font-semibold"
              data-testid="button-google-oauth"
            >
              <a href="/auth/google">
                <SiGoogle className="mr-2 h-5 w-5" />
                Login Google
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => {
                setShowLoginModal(true);
                setStep("email");
              }}
              className="neon-glow-cyan border-secondary h-14 text-base font-semibold hover:bg-secondary/10"
              data-testid="button-email-login"
            >
              <Bot className="mr-2 h-5 w-5" />
              Login Email
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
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

          {/* Admin Login Link */}
          <div className="text-center pt-4">
            <p className="text-sm text-muted-foreground">
              Admin?{" "}
              <a href="/admin/login" className="text-primary hover:text-primary/80 font-semibold transition">
                Login di sini
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <Card className="glassmorphism w-full max-w-md border-primary/30">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div>
                <CardTitle className="text-2xl">
                  {step === "email" ? "Login dengan Email" : "Verifikasi OTP"}
                </CardTitle>
                <CardDescription>
                  {step === "email"
                    ? "Masukkan email dan ID Telegram Anda"
                    : "Masukkan kode 6 digit dari Telegram"}
                </CardDescription>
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
            </CardHeader>

            <CardContent className="space-y-6">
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
