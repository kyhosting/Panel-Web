import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Rocket, Zap, Code2, Heart, Settings } from "lucide-react";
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
              📚 Panduan Lengkap KIFZLDEV BOT CLOUD
            </h1>
            <p className="text-muted-foreground text-lg">Semua yang perlu Anda ketahui untuk mulai hosting bot Telegram Anda</p>
          </div>

          {/* Getting Started */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Rocket className="h-5 w-5 text-primary" />
                🚀 Mulai Dengan Cepat
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                DEVELOPER KIFZLDEV membuat proses ini sesederhana mungkin. Ikuti 5 langkah berikut dan bot Anda siap berjalan!
              </p>
              <ol className="space-y-3 text-sm">
                <li className="flex gap-3">
                  <span className="font-bold text-primary bg-primary/20 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">1</span>
                  <span><strong>Login:</strong> Gunakan Google atau Email OTP untuk login ke dashboard Anda</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-secondary bg-secondary/20 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">2</span>
                  <span><strong>Persiapkan Bot Token:</strong> Dapatkan token bot dari @BotFather di Telegram</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary bg-primary/20 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">3</span>
                  <span><strong>Cari ID Telegram Anda:</strong> Gunakan @userinfobot untuk mendapat ID Telegram unik Anda</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-secondary bg-secondary/20 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">4</span>
                  <span><strong>Buat Bot Baru:</strong> Klik "Buat Bot", isi token dan ID Telegram, pilih versi (V1 atau V2)</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary bg-primary/20 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">5</span>
                  <span><strong>Selesai!</strong> Bot Anda otomatis di-deploy. Lihat status di dashboard Anda</span>
                </li>
              </ol>
            </CardContent>
          </Card>

          {/* Dashboard Guide */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-primary" />
                📊 Memahami Dashboard
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Dashboard Anda adalah command center untuk semua bot. Berikut apa yang bisa Anda lakukan:
              </p>
              <div className="space-y-3">
                <div className="border-l-4 border-primary pl-4">
                  <h4 className="font-semibold text-primary mb-1">📋 Daftar Bot Anda</h4>
                  <p className="text-sm text-muted-foreground">Lihat semua bot yang sedang berjalan dengan status real-time (aktif, berhenti, error)</p>
                </div>
                <div className="border-l-4 border-secondary pl-4">
                  <h4 className="font-semibold text-secondary mb-1">▶️ Kontrol Bot</h4>
                  <p className="text-sm text-muted-foreground">Mulai, hentikan, atau restart bot dengan satu klik. Lihat log untuk debugging.</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <h4 className="font-semibold text-primary mb-1">📈 Monitor Performance</h4>
                  <p className="text-sm text-muted-foreground">Pantau penggunaan CPU, memory, dan aktivitas bot secara real-time</p>
                </div>
                <div className="border-l-4 border-secondary pl-4">
                  <h4 className="font-semibold text-secondary mb-1">⚙️ Konfigurasi Bot</h4>
                  <p className="text-sm text-muted-foreground">Edit token, setting, atau source code bot Anda kapan saja</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Mengelola Bot */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code2 className="h-5 w-5 text-primary" />
                🎮 Mengelola Bot Anda
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="bg-primary/10 p-4 rounded">
                  <h4 className="font-semibold text-primary mb-2">✏️ Edit Source Code</h4>
                  <p className="text-sm text-muted-foreground mb-2">Ingin mengubah bot Anda? Mudah saja:</p>
                  <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                    <li>• Buka folder bot Anda di file manager</li>
                    <li>• Edit code atau config files</li>
                    <li>• Klik "Restart Bot" di dashboard</li>
                    <li>• Bot akan langsung update dengan perubahan Anda</li>
                  </ul>
                </div>
                <div className="bg-secondary/10 p-4 rounded">
                  <h4 className="font-semibold text-secondary mb-2">🔄 Restart Bot</h4>
                  <p className="text-sm text-muted-foreground">
                    Bot sering di-restart untuk menerapkan update. Restart hanya butuh beberapa detik dan bot siap jalan lagi!
                  </p>
                </div>
                <div className="bg-primary/10 p-4 rounded">
                  <h4 className="font-semibold text-primary mb-2">🗑️ Hapus Bot</h4>
                  <p className="text-sm text-muted-foreground">
                    Tidak perlu bot lagi? Hapus dengan aman. Semua data bot akan dihapus permanen (tidak bisa dipulihkan).
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tips & Tricks */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-primary" />
                💡 Tips & Trik dari DEVELOPER KIFZLDEV
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span><strong>Backup Rutin:</strong> Simpan backup config bot Anda secara berkala. Jika terjadi error, Anda bisa restore cepat.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold">✓</span>
                  <span><strong>Monitoring:</strong> Cek dashboard minimal seminggu sekali. Pastikan bot tetap aktif dan berjalan normal.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span><strong>Update Regular:</strong> Jika ada bug atau fitur baru di bot Anda, update segera melalui edit code + restart.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold">✓</span>
                  <span><strong>Gunakan V2:</strong> Kalau bot Anda high-traffic, upgrade ke V2 (Python) untuk performa lebih stabil.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span><strong>Error Log:</strong> Saat bot error, cek error log di dashboard untuk debug lebih cepat.</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Troubleshooting */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                🔧 Troubleshooting & FAQ
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="border-b border-primary/20 pb-3">
                  <h4 className="font-semibold text-primary mb-2">Bot tidak mau connect ke Telegram?</h4>
                  <p className="text-sm text-muted-foreground">Periksa: token bot sudah benar? Tidak ada typo? Jika masih error, restart bot atau hubungi DEVELOPER KIFZLDEV di menu Kontak.</p>
                </div>
                <div className="border-b border-primary/20 pb-3">
                  <h4 className="font-semibold text-primary mb-2">Bot sering crash?</h4>
                  <p className="text-sm text-muted-foreground">Bisa jadi memory usage tinggi. Upgrade ke V2 atau optimization code Anda. Cek error log di dashboard untuk detail error.</p>
                </div>
                <div className="border-b border-primary/20 pb-3">
                  <h4 className="font-semibold text-primary mb-2">Bagaimana cara backup data bot?</h4>
                  <p className="text-sm text-muted-foreground">Download folder bot dari file manager. Semua config dan data Anda ada di sana. Simpan di drive Anda untuk safety.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-2">Bot berhenti tiba-tiba. Kenapa?</h4>
                  <p className="text-sm text-muted-foreground">Bot auto-restart saat crash. Cek error log untuk tahu penyebabnya. Kalau terus restart, ada bug di code atau memory leak.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Best Practices */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Rocket className="h-5 w-5 text-primary" />
                🌟 Best Practices untuk Bot Production
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="bg-primary/10 p-4 rounded">
                  <h4 className="font-semibold text-primary mb-2">1. Gunakan Error Handler yang Baik</h4>
                  <p className="text-sm text-muted-foreground">Pastikan bot Anda punya try-catch untuk handle error gracefully. Jangan biarkan unhandled exception.</p>
                </div>
                <div className="bg-secondary/10 p-4 rounded">
                  <h4 className="font-semibold text-secondary mb-2">2. Monitor Resource Usage</h4>
                  <p className="text-sm text-muted-foreground">Cek memory dan CPU usage secara berkala. Jika terus membengkak, ada memory leak di code Anda.</p>
                </div>
                <div className="bg-primary/10 p-4 rounded">
                  <h4 className="font-semibold text-primary mb-2">3. Logging yang Informatif</h4>
                  <p className="text-sm text-muted-foreground">Tambahkan logging di point-point penting. Akan memudahkan debugging kalau ada masalah.</p>
                </div>
                <div className="bg-secondary/10 p-4 rounded">
                  <h4 className="font-semibold text-secondary mb-2">4. Update & Test Terlebih Dahulu</h4>
                  <p className="text-sm text-muted-foreground">Test code Anda di lokal dulu sebelum upload. Jangan langsung push yang belum teruji ke production.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6 text-center text-muted-foreground">
        <p className="font-mono text-sm">KIFZLDEV BOT CLOUD © 2025 - Panduan Lengkap oleh DEVELOPER KIFZLDEV dengan ❤️</p>
      </footer>
    </div>
  );
}
