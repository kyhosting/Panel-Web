import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Zap, Code2, Rocket } from "lucide-react";
import { useState } from "react";

export default function Dokumentasi() {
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
          <BookOpen className="h-5 w-5" />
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
              📚 Dokumentasi Sistem
            </h1>
            <p className="text-muted-foreground text-lg">Panduan lengkap untuk menggunakan KIFZLDEV BOT CLOUD</p>
          </div>

          {/* Struktur File */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code2 className="h-5 w-5 text-primary" />
                Struktur File Proyek
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-background/50 border border-primary/20 rounded p-4 font-mono text-sm overflow-x-auto">
                <pre className="text-muted-foreground">{`kifzldev-bot-cloud/
├── client/
│   └── src/
│       ├── pages/          (Halaman utama)
│       ├── components/     (UI komponen)
│       └── assets/         (Gambar & CSS)
├── server/
│   ├── routes.ts          (API endpoints)
│   ├── storage.ts         (Database layer)
│   └── system/            (Bot management)
├── shared/
│   └── schema.ts          (Data models)
└── package.json
`}</pre>
              </div>
            </CardContent>
          </Card>

          {/* API Endpoints */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                API Endpoints Utama
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="bg-primary/10 p-4 rounded border-l-4 border-primary">
                  <p className="font-mono text-sm font-semibold text-primary mb-1">POST /api/auth/google</p>
                  <p className="text-sm text-muted-foreground">Login dengan Google OAuth</p>
                </div>
                <div className="bg-secondary/10 p-4 rounded border-l-4 border-secondary">
                  <p className="font-mono text-sm font-semibold text-secondary mb-1">POST /api/auth/email/request</p>
                  <p className="text-sm text-muted-foreground">Minta kode OTP ke email</p>
                </div>
                <div className="bg-primary/10 p-4 rounded border-l-4 border-primary">
                  <p className="font-mono text-sm font-semibold text-primary mb-1">POST /api/auth/email/verify</p>
                  <p className="text-sm text-muted-foreground">Verifikasi kode OTP</p>
                </div>
                <div className="bg-secondary/10 p-4 rounded border-l-4 border-secondary">
                  <p className="font-mono text-sm font-semibold text-secondary mb-1">GET /api/user/bots</p>
                  <p className="text-sm text-muted-foreground">List semua bot milik user</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Deploy */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Rocket className="h-5 w-5 text-primary" />
                Cara Deploy Bot
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ol className="space-y-3 text-sm">
                <li className="flex gap-3">
                  <span className="font-bold text-primary min-w-fit">1.</span>
                  <span>Login ke dashboard KIFZLDEV BOT CLOUD</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-secondary min-w-fit">2.</span>
                  <span>Klik tombol "Buat Bot Baru"</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary min-w-fit">3.</span>
                  <span>Masukkan Bot Token dan Telegram ID</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-secondary min-w-fit">4.</span>
                  <span>Pilih versi: V1 (gratis) atau V2 (premium)</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary min-w-fit">5.</span>
                  <span>Sistem otomatis clone repository dan deploy</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-secondary min-w-fit">6.</span>
                  <span>Bot siap digunakan! Lihat status di dashboard</span>
                </li>
              </ol>
            </CardContent>
          </Card>

          {/* Mengedit Bot */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code2 className="h-5 w-5 text-primary" />
                Cara Edit Bot
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p className="text-muted-foreground">
                Untuk mengedit bot Anda:
              </p>
              <ol className="space-y-2 ml-4">
                <li>1. Akses folder bot di server: <span className="font-mono">/bots/{'{userId}'}/{'{botId}'}</span></li>
                <li>2. Edit file konfigurasi atau source code</li>
                <li>3. Klik tombol "Restart Bot" di dashboard</li>
                <li>4. Bot akan restart dengan kode terbaru</li>
              </ol>
            </CardContent>
          </Card>

          {/* Fitur Lanjutan */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                Fitur Lanjutan
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">▪</span>
                  <span><strong>Auto-Restart:</strong> Bot otomatis restart jika crash</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold">▪</span>
                  <span><strong>Process Monitoring:</strong> Monitor CPU & Memory usage</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">▪</span>
                  <span><strong>GitHub Auto-Deploy:</strong> Deploy otomatis dari push GitHub</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold">▪</span>
                  <span><strong>Backup & Restore:</strong> Backup config & restore kapan saja</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6 text-center text-muted-foreground">
        <p className="font-mono text-sm">KIFZLDEV BOT CLOUD © 2024 - Dokumentasi Lengkap oleh DEVELOPER KIFZLDEV</p>
      </footer>
    </div>
  );
}
