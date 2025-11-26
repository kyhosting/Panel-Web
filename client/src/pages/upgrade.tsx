import { useState } from "react";
import { Link } from "wouter";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  Crown, 
  CheckCircle2, 
  ArrowLeft, 
  Zap, 
  Bot, 
  Shield, 
  Cpu,
  Clock
} from "lucide-react";
import type { User } from "@shared/schema";

export default function UpgradePage() {
  const { toast } = useToast();
  const [hasPaid, setHasPaid] = useState(false);

  const { data: user } = useQuery<User>({
    queryKey: ["/api/user/me"],
  });

  const requestUpgradeMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", "/api/upgrade/request");
    },
    onSuccess: () => {
      setHasPaid(true);
      toast({
        title: "Request Submitted",
        description: "Your upgrade request has been sent to admin. You will be notified via Telegram once approved.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit upgrade request",
        variant: "destructive",
      });
    },
  });

  if (user?.premium) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-6">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10 opacity-50" />
        
        <Card className="glassmorphism w-full max-w-md relative z-10">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <div className="bg-primary/20 p-4 rounded-full neon-glow-purple mb-4">
              <Crown className="h-12 w-12 text-primary" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Already Premium!</h2>
            <p className="text-muted-foreground text-center mb-6">
              You already have access to V2 Python bots with all premium features.
            </p>
            <Button asChild data-testid="button-back-dashboard">
              <Link href="/dashboard">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10 opacity-50" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(155,92,255,0.05),transparent_70%)]" />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Back Button */}
        <Button variant="ghost" className="mb-6" asChild data-testid="button-back">
          <Link href="/dashboard">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Link>
        </Button>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-primary/20 p-4 rounded-full neon-glow-purple">
              <Crown className="h-12 w-12 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-4">
            Upgrade to <span className="text-primary">Premium V2</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Unlock the full power of KIFZLDEV BOT CLOUD with Python-based V2 bots 
            featuring advanced features and capabilities
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Card className="glassmorphism hover-elevate">
            <CardContent className="flex items-start gap-4 p-6">
              <div className="bg-primary/20 p-3 rounded-lg">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Python Power</h3>
                <p className="text-sm text-muted-foreground">
                  Advanced V2 Python bot with more features and capabilities
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="glassmorphism hover-elevate">
            <CardContent className="flex items-start gap-4 p-6">
              <div className="bg-secondary/20 p-3 rounded-lg">
                <Bot className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">More Commands</h3>
                <p className="text-sm text-muted-foreground">
                  Extended command set with additional bot functionalities
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="glassmorphism hover-elevate">
            <CardContent className="flex items-start gap-4 p-6">
              <div className="bg-primary/20 p-3 rounded-lg">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Priority Support</h3>
                <p className="text-sm text-muted-foreground">
                  Get faster response and priority assistance
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="glassmorphism hover-elevate">
            <CardContent className="flex items-start gap-4 p-6">
              <div className="bg-secondary/20 p-3 rounded-lg">
                <Cpu className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Better Performance</h3>
                <p className="text-sm text-muted-foreground">
                  Optimized code for faster and more reliable operation
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* QRIS Payment Section */}
        <Card className="glassmorphism max-w-lg mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Complete Payment</CardTitle>
            <CardDescription>
              Scan the QRIS code below to make payment
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* QRIS Placeholder */}
            <div className="bg-white p-6 rounded-lg mx-auto w-64 h-64 flex items-center justify-center">
              <div className="text-center text-gray-600">
                <div className="border-4 border-dashed border-gray-300 rounded-lg p-8">
                  <p className="text-sm font-medium">QRIS Code</p>
                  <p className="text-xs mt-2">Payment QR will appear here</p>
                </div>
              </div>
            </div>

            {/* Payment Instructions */}
            <div className="space-y-3">
              <h4 className="font-semibold text-center">Payment Instructions:</h4>
              <ol className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-secondary mt-0.5 shrink-0" />
                  Open your mobile banking or e-wallet app
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-secondary mt-0.5 shrink-0" />
                  Scan the QRIS code above
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-secondary mt-0.5 shrink-0" />
                  Complete the payment
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-secondary mt-0.5 shrink-0" />
                  Click "I've Paid" button below
                </li>
              </ol>
            </div>

            {hasPaid ? (
              <div className="text-center space-y-4 py-4">
                <div className="flex justify-center">
                  <div className="bg-green-500/20 p-3 rounded-full">
                    <Clock className="h-6 w-6 text-green-500" />
                  </div>
                </div>
                <div>
                  <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/50">
                    Pending Approval
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Your upgrade request has been submitted. Admin will review and approve your request.
                  You will receive a notification on Telegram once approved.
                </p>
                <Button variant="outline" asChild data-testid="button-back-after-request">
                  <Link href="/dashboard">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Dashboard
                  </Link>
                </Button>
              </div>
            ) : (
              <Button
                className="w-full neon-glow-purple"
                size="lg"
                onClick={() => requestUpgradeMutation.mutate()}
                disabled={requestUpgradeMutation.isPending}
                data-testid="button-ive-paid"
              >
                {requestUpgradeMutation.isPending ? "Submitting..." : "I've Paid - Request Upgrade"}
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
