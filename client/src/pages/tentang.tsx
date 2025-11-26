import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Code2, Palette, Users, Target, Shield } from "lucide-react";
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
          <Zap className="h-5 w-5" />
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
              ℹ️ Tentang Pembuatan Website Ini
            </h1>
            <p className="text-muted-foreground text-lg">Filosofi, tujuan, dan teknologi di balik KIFZLDEV BOT CLOUD</p>
          </div>

          {/* Tujuan */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Tujuan & Visi
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                KIFZLDEV BOT CLOUD dibuat karena kami percaya hosting bot Telegram seharusnya mudah dan aman untuk semua orang. Kami ingin setiap developer bisa fokus bikin bot yang keren, tanpa khawatir soal server dan infrastructure yang rumit.
              </p>
              <div className="bg-primary/10 border-l-4 border-primary p-4 rounded">
                <p className="text-sm font-semibold text-primary mb-2">🎯 Misi Kami</p>
                <p className="text-sm text-muted-foreground">
                  Memberikan platform hosting bot Telegram yang terpercaya, mudah digunakan, super aman, dan didukung penuh oleh DEVELOPER KIFZLDEV untuk komunitas developer Indonesia.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Teknologi */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code2 className="h-5 w-5 text-primary" />
                Teknologi yang Digunakan
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-primary/10 p-4 rounded">
                  <h4 className="font-semibold text-primary mb-2">Frontend</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• React 18 + TypeScript</li>
                    <li>• Vite (build tool modern)</li>
                    <li>• Tailwind CSS</li>
                    <li>• Shadcn UI components</li>
                  </ul>
                </div>
                <div className="bg-secondary/10 p-4 rounded">
                  <h4 className="font-semibold text-secondary mb-2">Backend</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Node.js + Express.js</li>
                    <li>• PostgreSQL Database</li>
                    <li>• Drizzle ORM</li>
                    <li>• Passport.js Auth</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Desain */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5 text-primary" />
                Konsep Desain: Dark + Neon
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                DEVELOPER KIFZLDEV memilih dark mode dengan neon ungu & cyan karena beberapa alasan yang keren:
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold mt-0.5">✓</span>
                  <span><strong>Mata Tidak Lelah:</strong> Dark mode lebih nyaman kalau dipakai berjam-jam</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold mt-0.5">✓</span>
                  <span><strong>Kontras Sempurna:</strong> Warna neon menonjol terang di background gelap</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold mt-0.5">✓</span>
                  <span><strong>Vibe Modern & Tech:</strong> Terlihat futuristik dan cocok untuk developer</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold mt-0.5">✓</span>
                  <span><strong>Branding Unik:</strong> Neon ungu & cyan adalah identitas khas KIFZLDEV</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Filosofi */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Filosofi Interface
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="border-l-4 border-primary pl-4">
                  <h4 className="font-semibold text-primary mb-1">Simplicity First</h4>
                  <p className="text-sm text-muted-foreground">Setiap fitur dirancang sesederhana mungkin agar mudah dipahami siapa saja.</p>
                </div>
                <div className="border-l-4 border-secondary pl-4">
                  <h4 className="font-semibold text-secondary mb-1">Performance Oriented</h4>
                  <p className="text-sm text-muted-foreground">Loading cepat, animasi smooth, dan responsif di semua perangkat.</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <h4 className="font-semibold text-primary mb-1">User-Centric Design</h4>
                  <p className="text-sm text-muted-foreground">Setiap keputusan desain berfokus pada pengalaman pengguna terbaik.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* UX */}
          <Card className="glassmorphism border-primary/30 hover:border-primary/60 transition">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                User Experience (UX)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Pengalaman pengguna kami dirancang dengan prinsip:
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span><strong>Zero Learning Curve:</strong> Interface intuitif, tidak perlu tutorial panjang</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold">✓</span>
                  <span><strong>Fast Interactions:</strong> Semua aksi responsif tanpa delay</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span><strong>Clear Feedback:</strong> Setiap aksi memberikan feedback visual jelas</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold">✓</span>
                  <span><strong>Mobile First:</strong> Sempurna di mobile, tablet, dan desktop</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">✓</span>
                  <span><strong>Accessibility:</strong> Dapat digunakan oleh semua orang</span>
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
