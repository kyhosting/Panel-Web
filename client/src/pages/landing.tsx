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
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary animate-pulse">
              KIFZLDEV BOT CLOUD
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Platform hosting bot Telegram yang bikin segalanya jadi mudah. Cukup upload bot Anda, kami yang urus semuanya - dari deployment otomatis sampai monitoring 24/7. Fokus ke logika bot, biarkan kami yang handle infrastructure.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="space-y-16">
          {/* Intro */}
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              ✨ Kenapa Developer Pilih KIFZLDEV BOT CLOUD?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Kami bikin semua hal yang biasanya bikin stress jadi super mudah. Deployment, security, monitoring - semuanya sudah kami handle untuk Anda.
            </p>
          </div>

          {/* Main Benefits */}
          <div className="space-y-12">
            {/* Feature 1 */}
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <div className="flex-shrink-0">
                <div className="bg-primary/20 p-4 rounded-lg">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3">Deploy Bot dalam Detik, Bukan Jam</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Bagian tersulit dari hosting bot adalah setup infrastruktur. Tapi di sini? Cukup klik "Buat Bot", masukkan token Anda, dan langsung deploy. Repository Anda otomatis di-clone, dependencies ter-install, dan bot mulai jalan. Semuanya terjadi dalam hitungan detik, bukan jam atau hari. Anda bisa fokus ke fitur bot yang benar-benar penting.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <div className="flex-shrink-0">
                <div className="bg-secondary/20 p-4 rounded-lg">
                  <Server className="h-8 w-8 text-secondary" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3">Mulai Gratis, Upgrade Kapan Dibutuhkan</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Versi V1 gratis dengan NodeJS sudah cukup powerful untuk kebanyakan bot. Tapi kalau bot Anda berkembang dan butuh performa lebih? Tinggal upgrade ke V2 dengan Python yang lebih advanced. Tidak perlu beli server baru atau setup ulang. Cukup request upgrade, kami approve, selesai. Fleksibel sesuai kebutuhan Anda yang berubah seiring waktu.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <div className="flex-shrink-0">
                <div className="bg-primary/20 p-4 rounded-lg">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3">Security Bukan Sekedar Fitur, Tapi Standar</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Setiap bot Anda berjalan di container yang terisolasi - artinya bot Anda tidak bakal crash karena bot orang lain, dan sebaliknya. Semua data dienkripsi end-to-end, password di-hash dengan standar enterprise, dan monitoring 24/7 untuk deteksi ancaman. Anda tidak perlu setup security config yang rumit. Semuanya sudah aman dari awal.
                </p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <div className="flex-shrink-0">
                <div className="bg-secondary/20 p-4 rounded-lg">
                  <Cpu className="h-8 w-8 text-secondary" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3">Bot Crash? Kami Auto-Restart Tanpa Notif Panjang</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Masalah umum dari hosting bot adalah downtime. Bot crash, terus stuck offline hingga Anda sadar. Nah, di sini sistem kami otomatis detect dan restart bot dalam beberapa detik. Anda tetap fokus, bot tetap running. Cek dashboard kapan saja untuk lihat history dan error log kalau penasaran apa yang terjadi.
                </p>
              </div>
            </div>

            {/* Feature 5 */}
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <div className="flex-shrink-0">
                <div className="bg-primary/20 p-4 rounded-lg">
                  <Bot className="h-8 w-8 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3">Login Itu Harus Mudah, Bukan Ribet</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Dua pilihan login yang sama-sama aman. Pakai Google - langsung bisa masuk tanpa setup password baru. Atau pakai Email + OTP via Telegram - kode 6 digit yang langsung masuk ke Telegram Anda. Pilih yang paling cocok. Keduanya super cepat dan aman, tanpa perlu hafal password yang rumit.
                </p>
              </div>
            </div>

            {/* Feature 6 */}
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <div className="flex-shrink-0">
                <div className="bg-secondary/20 p-4 rounded-lg">
                  <CheckCircle2 className="h-8 w-8 text-secondary" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3">Dashboard yang Simpel, Bukan Kompleks</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Tidak ada fitur yang tidak berguna atau interface yang bikin bingung. Dashboard kami punya semua yang Anda butuh: daftar bot dengan status real-time, kontrol start/stop/restart, log untuk debugging, dan monitoring performa. Semuanya dalam satu tempat yang rapi dan intuitif. Bahkan orang yang pertama kali pakai platform pun langsung mengerti.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6">
        <div className="container mx-auto text-center text-muted-foreground">
          <p className="font-mono">KIFZLDEV BOT CLOUD © 2025</p>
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
