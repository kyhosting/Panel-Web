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
import { Bot, Info, AlignLeft, X } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function Login() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [step, setStep] = useState<"email" | "otp">("email");
  const [email, setEmail] = useState("");
  const [telegramId, setTelegramId] = useState("");
  const [otp, setOtp] = useState("");
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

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
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10 opacity-50" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(155,92,255,0.08),transparent_70%)]" />

      {/* Fixed Top Menu */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-gradient-to-b from-background via-background to-transparent">
        <div className="flex items-center gap-2">
          <div className="bg-primary/20 p-2 rounded-lg">
            <Bot className="h-5 w-5 text-primary" />
          </div>
          <span className="font-bold text-primary hidden sm:inline">KIFZLDEV</span>
        </div>

        {/* Hamburger Menu */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-2 hover:bg-primary/10 rounded-lg transition text-muted-foreground hover:text-primary"
          data-testid="button-menu"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <AlignLeft className="h-6 w-6" />}
        </button>
      </div>

      {/* Dropdown Menu - Absolute di pojok kiri atas */}
      {menuOpen && (
        <div className="fixed top-16 left-4 z-50 w-64 glassmorphism border border-primary/30 rounded-lg shadow-lg overflow-hidden">
          <div className="space-y-2 p-4">
            <Button
              asChild
              className="w-full neon-glow-purple justify-start text-base font-semibold"
              size="lg"
              data-testid="menu-google-login"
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
              }}
              className="w-full neon-glow-cyan border-secondary justify-start text-base font-semibold"
              variant="outline"
              size="lg"
              data-testid="menu-email-login"
            >
              <Bot className="mr-2 h-4 w-4" />
              Login dengan Email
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

      {/* Main Hero Content */}
      <div className="min-h-screen flex flex-col items-center justify-center p-4 pt-20 relative z-10">
        <div className="text-center space-y-8 max-w-3xl">
          {/* Big Title */}
          <div className="space-y-4">
            <div className="text-6xl md:text-7xl font-black bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent drop-shadow-lg">
              KIFZLDEV BOT
            </div>
            <div className="text-6xl md:text-7xl font-black bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent drop-shadow-lg -mt-4">
              CLOUD
            </div>
          </div>

          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground font-light max-w-2xl mx-auto leading-relaxed">
            Platform hosting bot Telegram dengan deployment otomatis V1 NodeJS dan V2 Python, serta fitur manajemen canggih
          </p>

          {/* Features Showcase */}
          <div className="grid md:grid-cols-3 gap-4 mt-12">
            <Card className="glassmorphism border-primary/30 hover-elevate group">
              <CardContent className="p-6 text-center space-y-3">
                <div className="flex justify-center">
                  <div className="text-4xl">⚡</div>
                </div>
                <div>
                  <h3 className="font-bold mb-2">Deployment Otomatis</h3>
                  <p className="text-sm text-muted-foreground">Clone dan jalankan bot tanpa setup manual</p>
                </div>
              </CardContent>
            </Card>

            <Card className="glassmorphism border-secondary/30 hover-elevate group">
              <CardContent className="p-6 text-center space-y-3">
                <div className="flex justify-center">
                  <div className="text-4xl">🚀</div>
                </div>
                <div>
                  <h3 className="font-bold mb-2">Dual Version</h3>
                  <p className="text-sm text-muted-foreground">V1 NodeJS gratis, upgrade ke V2 Python</p>
                </div>
              </CardContent>
            </Card>

            <Card className="glassmorphism border-green-500/30 hover-elevate group">
              <CardContent className="p-6 text-center space-y-3">
                <div className="flex justify-center">
                  <div className="text-4xl">🛡️</div>
                </div>
                <div>
                  <h3 className="font-bold mb-2">Aman & Terpercaya</h3>
                  <p className="text-sm text-muted-foreground">OAuth + OTP via Telegram</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* CTA */}
          <div className="pt-8 space-y-4">
            <p className="text-muted-foreground text-lg">
              Klik tombol menu <span className="text-primary font-bold">≡</span> untuk login
            </p>
            <p className="text-xs text-muted-foreground">
              Pilih Login dengan Google atau Email untuk memulai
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
