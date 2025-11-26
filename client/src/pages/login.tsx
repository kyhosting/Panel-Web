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
import { Bot, Info } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function Login() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [step, setStep] = useState<"email" | "otp">("email");
  const [email, setEmail] = useState("");
  const [telegramId, setTelegramId] = useState("");
  const [otp, setOtp] = useState("");

  const requestOtpMutation = useMutation({
    mutationFn: async (data: { email: string; telegramId: string }) => {
      const result = await apiRequest("POST", "/api/auth/email/request", data);
      return result;
    },
    onSuccess: () => {
      setStep("otp");
      toast({
        title: "OTP Sent",
        description: "Check your Telegram for the 6-digit verification code",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send OTP",
        variant: "destructive",
      });
    },
  });

  const verifyOtpMutation = useMutation({
    mutationFn: async (data: { email: string; otp: string }) => {
      const result = await apiRequest("POST", "/api/auth/email/verify", data);
      return result;
    },
    onSuccess: () => {
      toast({
        title: "Login Successful",
        description: "Welcome to KIFZLDEV BOT CLOUD",
      });
      setLocation("/dashboard");
    },
    onError: (error: any) => {
      toast({
        title: "Verification Failed",
        description: error.message || "Invalid or expired OTP",
        variant: "destructive",
      });
      setOtp("");
    },
  });

  const handleRequestOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !telegramId) {
      toast({
        title: "Missing Information",
        description: "Please provide both email and Telegram ID",
        variant: "destructive",
      });
      return;
    }
    requestOtpMutation.mutate({ email, telegramId });
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) {
      toast({
        title: "Invalid OTP",
        description: "Please enter the complete 6-digit code",
        variant: "destructive",
      });
      return;
    }
    verifyOtpMutation.mutate({ email, otp });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10 opacity-50" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(155,92,255,0.05),transparent_70%)]" />

      <Card className="glassmorphism w-full max-w-md relative z-10">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-primary/20 p-4 rounded-full neon-glow-purple">
              <Bot className="h-12 w-12 text-primary" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold">
            {step === "email" ? "Welcome Back" : "Verify OTP"}
          </CardTitle>
          <CardDescription>
            {step === "email" 
              ? "Sign in to manage your Telegram bots" 
              : "Enter the 6-digit code sent to your Telegram"}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {step === "email" ? (
            <form onSubmit={handleRequestOtp} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  data-testid="input-email"
                  className="bg-input border-border focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="telegram-id">Telegram ID</Label>
                <Input
                  id="telegram-id"
                  type="text"
                  placeholder="123456789"
                  value={telegramId}
                  onChange={(e) => setTelegramId(e.target.value)}
                  required
                  data-testid="input-telegram-id"
                  className="bg-input border-border focus:border-primary font-mono"
                />
                <Alert className="bg-accent/50 border-accent">
                  <Info className="h-4 w-4" />
                  <AlertDescription className="text-xs">
                    Get your Telegram ID from{" "}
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
                {requestOtpMutation.isPending ? "Sending..." : "Send OTP"}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="space-y-2">
                <Label className="text-center block">Enter 6-Digit Code</Label>
                <div className="flex justify-center">
                  <InputOTP
                    maxLength={6}
                    value={otp}
                    onChange={setOtp}
                    data-testid="input-otp"
                  >
                    <InputOTPGroup>
                      <InputOTPSlot index={0} className="border-primary" />
                      <InputOTPSlot index={1} className="border-primary" />
                      <InputOTPSlot index={2} className="border-primary" />
                      <InputOTPSlot index={3} className="border-primary" />
                      <InputOTPSlot index={4} className="border-primary" />
                      <InputOTPSlot index={5} className="border-primary" />
                    </InputOTPGroup>
                  </InputOTP>
                </div>
                <p className="text-xs text-muted-foreground text-center mt-2">
                  Code sent to Telegram ID: <span className="font-mono text-foreground">{telegramId}</span>
                </p>
              </div>

              <Button
                type="submit"
                className="w-full neon-glow-purple"
                disabled={verifyOtpMutation.isPending}
                data-testid="button-verify-otp"
              >
                {verifyOtpMutation.isPending ? "Verifying..." : "Verify & Login"}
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
                Back to Email
              </Button>
            </form>
          )}

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
            </div>
          </div>

          <Button
            variant="outline"
            className="w-full neon-glow-cyan border-secondary hover:bg-secondary/10"
            asChild
            data-testid="button-google-oauth"
          >
            <a href="/auth/google">
              <SiGoogle className="mr-2 h-4 w-4" />
              Google
            </a>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
