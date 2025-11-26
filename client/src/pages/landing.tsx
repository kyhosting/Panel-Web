import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Server, Bot, Zap, Shield, Cpu, CheckCircle2 } from "lucide-react";
import { SiGoogle } from "react-icons/si";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Neon Gradient */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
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
            Multi-bot Telegram hosting platform with automated deployment, 
            V1 NodeJS and V2 Python support, and advanced management features
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button
              size="lg"
              className="neon-glow-purple text-lg px-8 py-6 min-w-[200px]"
              asChild
              data-testid="button-google-login"
            >
              <a href="/auth/google">
                <SiGoogle className="mr-2 h-5 w-5" />
                Login with Google
              </a>
            </Button>
            
            <Button
              size="lg"
              variant="outline"
              className="neon-glow-cyan text-lg px-8 py-6 min-w-[200px] border-secondary hover:bg-secondary/10"
              asChild
              data-testid="button-email-login"
            >
              <Link href="/login">
                <Bot className="mr-2 h-5 w-5" />
                Login with Email
              </Link>
            </Button>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="glassmorphism p-6 hover-elevate">
              <Server className="h-12 w-12 text-primary mb-4 mx-auto" />
              <h3 className="text-xl font-semibold mb-2">Auto Deployment</h3>
              <p className="text-muted-foreground text-sm">
                Clone, configure, and start your bots automatically with zero manual setup
              </p>
            </Card>

            <Card className="glassmorphism p-6 hover-elevate">
              <Zap className="h-12 w-12 text-secondary mb-4 mx-auto" />
              <h3 className="text-xl font-semibold mb-2">Dual Version Support</h3>
              <p className="text-muted-foreground text-sm">
                Start with free V1 NodeJS bots, upgrade to premium V2 Python with advanced features
              </p>
            </Card>

            <Card className="glassmorphism p-6 hover-elevate">
              <Shield className="h-12 w-12 text-primary mb-4 mx-auto" />
              <h3 className="text-xl font-semibold mb-2">Secure & Isolated</h3>
              <p className="text-muted-foreground text-sm">
                Each bot runs in isolated environment with automatic restart and monitoring
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-center mb-12">
            Why Choose <span className="text-primary">KIFZLDEV</span> BOT CLOUD?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start gap-4">
              <div className="bg-primary/20 p-3 rounded-lg">
                <Cpu className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Process Management</h3>
                <p className="text-muted-foreground">
                  Automatic restart on failure, PID tracking, and real-time status monitoring
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-secondary/20 p-3 rounded-lg">
                <Bot className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Config Auto-Injection</h3>
                <p className="text-muted-foreground">
                  Smart detection and injection of bot tokens and Telegram IDs into config files
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-primary/20 p-3 rounded-lg">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Telegram OTP</h3>
                <p className="text-muted-foreground">
                  Secure email registration with OTP verification delivered via Telegram bot
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-secondary/20 p-3 rounded-lg">
                <Zap className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Keepalive System</h3>
                <p className="text-muted-foreground">
                  24/7 uptime with automatic health checks and recovery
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
    </div>
  );
}
