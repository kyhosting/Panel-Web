import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lock, Shield, Key, Eye, AlertCircle, CheckCircle2, Menu } from "lucide-react";
import { useState } from "react";
import { X } from "lucide-react";

export default function Keamanan() {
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
          <Shield className="h-5 w-5" />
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
              🔒 Keamanan Sistem
            </h1>
            <p className="text-muted-foreground text-lg">Infrastruktur aman dan terpercaya untuk melindungi bot Anda</p>
          </div>

          {/* Enkripsi */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5 text-primary" />
                Enkripsi Data End-to-End
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Kami memastikan setiap data Anda aman dengan enkripsi tingkat enterprise. Semua komunikasi dienkripsi menggunakan TLS 1.3, dan password disimpan dengan hashing bcryptjs yang super kuat.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                  <span><strong>Enkripsi Transport:</strong> Semua data dalam transit dilindungi TLS 1.3</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                  <span><strong>Hashing Password:</strong> bcryptjs dengan salt 10 (super aman!)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                  <span><strong>Token API:</strong> JWT dengan secret key yang tidak akan pernah bocor</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Login Security */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Key className="h-5 w-5 text-primary" />
                Keamanan Login & Autentikasi
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Kami menawarkan dua cara login yang sama-sama aman dan mudah. Pilih yang paling nyaman untuk Anda!
              </p>
              <div className="space-y-3">
                <div className="bg-primary/10 border-l-4 border-primary p-4 rounded">
                  <h4 className="font-semibold text-primary mb-2">✓ Login dengan Google</h4>
                  <p className="text-sm text-muted-foreground">Pakai akun Google Anda langsung - aman, cepat, dan tidak perlu ingat password baru.</p>
                </div>
                <div className="bg-secondary/10 border-l-4 border-secondary p-4 rounded">
                  <h4 className="font-semibold text-secondary mb-2">✓ Login dengan Email OTP</h4>
                  <p className="text-sm text-muted-foreground">Kami kirim kode 6 digit ke Telegram Anda. Hanya berlaku 10 menit, jadi pastikan segera digunakan!</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Data Privasi User */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-4 text-primary" />
                Data Bot Anda Terlindungi
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Data bot dan token Anda adalah milik Anda, bukan milik kami. Kami hanya menyimpannya dengan aman dan tidak akan pernah berbagi ke siapapun tanpa izin Anda.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                  <span>Database terisolasi dengan akses super ketat - hanya Anda bisa akses bot Anda</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                  <span>Session Anda otomatis logout setelah 30 menit jadi akun Anda tetap aman</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                  <span>Hapus bot kapan saja - semua data akan dihapus permanent, tidak ada jejak</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                  <span>Admin DEVELOPER KIFZLDEV bisa akses hanya untuk support & maintenance jika Anda minta</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Bot Isolation */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Isolasi Bot & Sistem
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Setiap bot Anda berjalan di container tersendiri yang terisolasi. Artinya, bot Anda tidak akan mengganggu bot orang lain, dan sebaliknya.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                  <span>Setiap bot = process terpisah yang terisolasi</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                  <span>Memory limit 256MB per bot (cukup untuk bot production)</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                  <span>File system sandbox - akses file aman dan terbatas</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                  <span>Jika bot crash, kami auto-restart tanpa notifikasi panjang</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Monitoring */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Monitoring & Threat Detection
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Tim kami selalu siaga untuk menjaga keamanan platform. Sistem kami dimonitor 24/7 dan langsung bertindak jika ada potensi ancaman.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                  <span>Deteksi ancaman real-time dengan AI & manual review</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                  <span>Rate limiting untuk API - mencegah abuse</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                  <span>DDoS protection yang responsif dan adaptif</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6 text-center text-muted-foreground">
        <p className="font-mono text-sm">KIFZLDEV BOT CLOUD © 2024 - Dikembangkan oleh DEVELOPER KIFZLDEV dengan ❤️</p>
      </footer>
    </div>
  );
}
