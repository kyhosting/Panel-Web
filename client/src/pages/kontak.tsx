import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MessageCircle, Github, Send } from "lucide-react";
import { useState } from "react";

export default function Kontak() {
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
          <Mail className="h-5 w-5" />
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
              📧 Kontak Developer
            </h1>
            <p className="text-muted-foreground text-lg">Hubungi kami untuk pertanyaan, feedback, atau kolaborasi</p>
          </div>

          {/* Contact Methods */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Email */}
            <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition hover:shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-primary" />
                  📧 Email
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm">
                  Email adalah cara formal untuk hubungin kami. Support untuk partnership, business inquiry, atau pertanyaan umum.
                </p>
                <a
                  href="mailto:developer@kifzldev.com"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 hover:bg-primary/30 border border-primary rounded-lg text-primary font-semibold transition"
                  data-testid="button-email"
                >
                  <Mail className="h-4 w-4" />
                  developer@kifzldev.com
                </a>
              </CardContent>
            </Card>

            {/* Telegram */}
            <Card className="glassmorphism border-secondary/30 hover:border-secondary/60 transition hover:shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 text-secondary" />
                  💬 Telegram
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm">
                  Prefer chat langsung? Hubungi kami di Telegram. Response lebih cepat, real-time support, dan bisa direct discussion tentang bot Anda.
                </p>
                <a
                  href="https://t.me/kifzldev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/20 hover:bg-secondary/30 border border-secondary rounded-lg text-secondary font-semibold transition"
                  data-testid="button-telegram"
                >
                  <MessageCircle className="h-4 w-4" />
                  @kifzldev
                </a>
              </CardContent>
            </Card>
          </div>

          {/* GitHub */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Github className="h-5 w-5 text-primary" />
                🔗 GitHub Repository
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Penasaran bagaimana kami build platform ini? Semua kode KIFZLDEV BOT CLOUD ada di GitHub. Silakan fork, star, atau bahkan kontribusi code Anda!
              </p>
              <a
                href="https://github.com/kifzldev/bot-cloud"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 hover:bg-primary/30 border border-primary rounded-lg text-primary font-semibold transition"
                data-testid="button-github"
              >
                <Github className="h-4 w-4" />
                github.com/kifzldev/bot-cloud
              </a>
            </CardContent>
          </Card>

          {/* Support Form */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Send className="h-5 w-5 text-primary" />
                Kirim Pesan Langsung
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Nama Anda</label>
                  <input
                    type="text"
                    placeholder="Masukkan nama"
                    className="w-full px-4 py-2 bg-input border border-primary/30 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60"
                    data-testid="input-name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email Anda</label>
                  <input
                    type="email"
                    placeholder="nama@email.com"
                    className="w-full px-4 py-2 bg-input border border-primary/30 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60"
                    data-testid="input-email-form"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Pesan</label>
                  <textarea
                    placeholder="Tulis pesan Anda di sini..."
                    rows={5}
                    className="w-full px-4 py-2 bg-input border border-primary/30 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 resize-none"
                    data-testid="input-message"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full neon-glow-purple"
                  data-testid="button-send"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Kirim Pesan
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* FAQ Section */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle>❓ Pertanyaan Umum (FAQ)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="border-b border-primary/20 pb-3">
                  <h4 className="font-semibold text-primary mb-2">Berapa biaya untuk menggunakan platform?</h4>
                  <p className="text-sm text-muted-foreground">
                    KIFZLDEV BOT CLOUD menawarkan tier gratis (V1 - NodeJS) dan premium (V2 - Python). Silakan lihat halaman upgrade untuk detail pricing.
                  </p>
                </div>
                <div className="border-b border-primary/20 pb-3">
                  <h4 className="font-semibold text-primary mb-2">Berapa lama bot saya akan aktif?</h4>
                  <p className="text-sm text-muted-foreground">
                    Bot Anda akan aktif 24/7 selama berlangganan. Kami memiliki uptime guarantee 99.5%.
                  </p>
                </div>
                <div className="border-b border-primary/20 pb-3">
                  <h4 className="font-semibold text-primary mb-2">Bagaimana cara upgrade ke versi premium?</h4>
                  <p className="text-sm text-muted-foreground">
                    Klik tombol "Upgrade" di dashboard Anda, pilih paket premium, dan follow petunjuk pembayaran.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-2">Apa bedanya V1 dan V2?</h4>
                  <p className="text-sm text-muted-foreground">
                    V1 (gratis) menggunakan NodeJS, V2 (premium) menggunakan Python dengan fitur lebih advanced dan resource lebih banyak.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6 text-center text-muted-foreground">
        <p className="font-mono text-sm">KIFZLDEV BOT CLOUD © 2024 - Hubungi DEVELOPER KIFZLDEV untuk Support & Kolaborasi</p>
      </footer>
    </div>
  );
}
