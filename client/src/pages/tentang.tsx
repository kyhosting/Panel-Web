import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Code2, Users, Target, Globe, Rocket } from "lucide-react";
import { useState } from "react";

export default function Tentang() {
  const [, setLocation] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenu = () => setMenuOpen(!menuOpen);

  return (
    <div className="min-h-screen bg-background">
      {/* Header dengan Menu Titik Tiga */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-gradient-to-b from-background via-background to-transparent border-b border-primary/20">
        <button
          onClick={() => setLocation("/")}
          className="flex items-center gap-2 text-primary font-bold hover:opacity-80"
          data-testid="button-home"
        >
          <Target className="h-5 w-5" />
          <span className="hidden sm:inline">KIFZLDEV</span>
        </button>

        <button
          onClick={handleMenu}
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
              onClick={() => setLocation("/")}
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
                onClick={() => setLocation("/")}
                variant="ghost"
                className="w-full justify-start text-sm text-muted-foreground hover:text-primary"
                data-testid="menu-home"
              >
                🏠 Kembali ke Beranda
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="space-y-8">
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary animate-pulse">
              ℹ️ Tentang KIFZLDEV BOT CLOUD
            </h1>
            <p className="text-muted-foreground text-lg">Kenapa kami buat platform ini dan apa yang membuatnya berbeda</p>
          </div>

          {/* Alasan Dibuat */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Kenapa KIFZLDEV BOT CLOUD Ada?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                DEVELOPER KIFZLDEV lihat banyak developer yang pengen bikin bot Telegram tapi takut sama masalah server, infrastructure, deployment. Mereka harus rent server sendiri, setup database, deal dengan error di production. Capek! 
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Makanya DEVELOPER KIFZLDEV buat KIFZLDEV BOT CLOUD - platform yang handle semua urusan infrastructure, jadi developer bisa fokus ke yang penting: membuat bot yang keren dan fungsional!
              </p>
              <div className="bg-primary/10 border-l-4 border-primary p-4 rounded">
                <p className="text-sm font-semibold text-primary mb-2">🎯 Visi Kami</p>
                <p className="text-sm text-muted-foreground">
                  Membuat deployment bot Telegram semudah upload kode. Tanpa ribet, tanpa kompromi di security. Itu aja!
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Keunggulan */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Rocket className="h-5 w-5 text-primary" />
                Apa yang Bikin Kami Beda?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-3">
                <div className="border-l-4 border-primary pl-4">
                  <h4 className="font-semibold text-primary mb-1">⚡ Super Cepat Deploy</h4>
                  <p className="text-sm text-muted-foreground">Dari klik tombol "Buat Bot" sampai bot aktif? Hitungan detik. Sistem kami auto-clone repo, auto-setup, auto-deploy. Semuanya otomatis!</p>
                </div>
                <div className="border-l-4 border-secondary pl-4">
                  <h4 className="font-semibold text-secondary mb-1">🔒 Secure by Default</h4>
                  <p className="text-sm text-muted-foreground">Tidak perlu konfigurasi security yang ribet. Semua sudah aman dari default: enkripsi, auto-restart, monitoring 24/7. Kita jaga bot Anda serius-serius.</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <h4 className="font-semibold text-primary mb-1">💪 Dual Version Support</h4>
                  <p className="text-sm text-muted-foreground">Mulai gratis dengan V1 (NodeJS), atau upgrade ke V2 (Python) kalau bot Anda makin kompleks. Fleksibel sesuai kebutuhan Anda.</p>
                </div>
                <div className="border-l-4 border-secondary pl-4">
                  <h4 className="font-semibold text-secondary mb-1">🤝 Support dari DEVELOPER KIFZLDEV</h4>
                  <p className="text-sm text-muted-foreground">Ada masalah? Hubungi kami langsung. DEVELOPER KIFZLDEV siap membantu debugging, optimize performa, atau discuss fitur baru.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Fitur Utama */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                Fitur Unggulan Platform
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-primary/10 p-4 rounded">
                  <h4 className="font-semibold text-primary mb-3">GitHub Auto-Deploy</h4>
                  <p className="text-sm text-muted-foreground">Push ke GitHub, platform otomatis clone dan deploy. Tidak perlu manual upload atau FTP. Git-based workflow seperti di production-grade company!</p>
                </div>
                <div className="bg-secondary/10 p-4 rounded">
                  <h4 className="font-semibold text-secondary mb-3">Auto-Restart & Monitoring</h4>
                  <p className="text-sm text-muted-foreground">Bot crash? Tidak perlu khawatir. Sistem auto-restart dan terus monitor performa. Dashboard real-time buat tracking status bot.</p>
                </div>
                <div className="bg-primary/10 p-4 rounded">
                  <h4 className="font-semibold text-primary mb-3">Dual Auth System</h4>
                  <p className="text-sm text-muted-foreground">Login pakai Google atau Email OTP via Telegram. Pilih yang paling nyaman, keduanya super aman dan instant.</p>
                </div>
                <div className="bg-secondary/10 p-4 rounded">
                  <h4 className="font-semibold text-secondary mb-3">Admin Dashboard</h4>
                  <p className="text-sm text-muted-foreground">Kelola semua bot dari satu dashboard yang cantik. Start, stop, restart, delete - semua cukup satu klik dari interface yang intuitif.</p>
                </div>
                <div className="bg-primary/10 p-4 rounded">
                  <h4 className="font-semibold text-primary mb-3">Resource Isolation</h4>
                  <p className="text-sm text-muted-foreground">Setiap bot jalan di container terpisah. Bot Anda tidak bakal crash karena bot orang lain, dan sebaliknya. Terisolasi dengan sempurna.</p>
                </div>
                <div className="bg-secondary/10 p-4 rounded">
                  <h4 className="font-semibold text-secondary mb-3">Upgrade Request System</h4>
                  <p className="text-sm text-muted-foreground">Mulai gratis, terus berkembang? Ada upgrade path yang jelas. Submit request, DEVELOPER KIFZLDEV review, approve, dan Anda bisa unlock fitur V2.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* User-Friendly */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Untuk Siapa Aja Platform Ini?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="bg-primary/10 p-4 rounded">
                  <h4 className="font-semibold text-primary mb-2">👨‍💻 Developer Individual</h4>
                  <p className="text-sm text-muted-foreground">Bikin bot side project? Pas sekali. Tidak perlu setup server rumit, cukup fokus coding. Deploy dalam beberapa klik.</p>
                </div>
                <div className="bg-secondary/10 p-4 rounded">
                  <h4 className="font-semibold text-secondary mb-2">👥 Tim Startup</h4>
                  <p className="text-sm text-muted-foreground">Butuh host bot untuk product Anda? KIFZLDEV BOT CLOUD scalable, reliable, dan support-nya bagus. Fokus ke bisnis logic, bukan infrastructure.</p>
                </div>
                <div className="bg-primary/10 p-4 rounded">
                  <h4 className="font-semibold text-primary mb-2">🏢 Agency & Freelancer</h4>
                  <p className="text-muted-foreground">Client minta hosting bot? Ini solusi terbaik. Paket harga jelas, uptime terjamin, support professional. Tinggal reference ke DEVELOPER KIFZLDEV, selesai!</p>
                </div>
                <div className="bg-secondary/10 p-4 rounded">
                  <h4 className="font-semibold text-secondary mb-2">🎓 Learner & Hobbyist</h4>
                  <p className="text-sm text-muted-foreground">Lagi belajar bikin bot? Platform kami beginner-friendly. Dokumentasi lengkap, error messages yang jelas, dan support dari DEVELOPER KIFZLDEV kapan butuh.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Philosophy */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-primary" />
                Filosofi DEVELOPER KIFZLDEV
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span><strong>Simple First:</strong> Bikin segala sesuatu semudah mungkin. Tidak ada unnecessary complexity. Kalau bisa 1 klik, tidak perlu 10 langkah.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold">✓</span>
                  <span><strong>Secure by Default:</strong> Security bukan pilihan, tapi standar. Semua sudah aman tanpa developer harus configure rumit.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span><strong>Developer Experience:</strong> Kami hargai waktu Anda. Dashboard yang intuitif, dokumentasi yang jelas, dan support yang responsif.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold">✓</span>
                  <span><strong>Community First:</strong> Kami support komunitas developer Indonesia. Fair pricing, transparan, dan welcome feedback untuk improvement.</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6 text-center text-muted-foreground">
        <p className="font-mono text-sm">KIFZLDEV BOT CLOUD © 2024 - Dibuat dengan ❤️ oleh DEVELOPER KIFZLDEV untuk Developer Indonesia</p>
      </footer>
    </div>
  );
}
