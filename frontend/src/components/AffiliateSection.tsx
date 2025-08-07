import { Share2, Copy, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export function AffiliateSection() {
  const [copied, setCopied] = useState(false);
  const referralLink = "https://7xupstox.com/ref/UX574335";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-gradient-card shadow-card rounded-xl p-6 border border-border">
      <h3 className="text-xl font-bold text-foreground mb-6 flex items-center">
        <Users className="h-6 w-6 text-primary mr-2" />
        Affiliate Program
      </h3>
      
      <div className="space-y-6">
        {/* Referral Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-gradient-primary rounded-lg glow-neon text-center">
            <div className="text-2xl font-bold text-primary-foreground">127</div>
            <div className="text-sm text-primary-foreground/80">Total Referrals</div>
          </div>
          <div className="p-4 bg-gradient-secondary rounded-lg glow-accent text-center">
            <div className="text-2xl font-bold text-accent-foreground">43</div>
            <div className="text-sm text-accent-foreground/80">Active This Month</div>
          </div>
          <div className="p-4 bg-gradient-primary rounded-lg glow-neon text-center">
            <div className="text-2xl font-bold text-primary-foreground">₹45,000</div>
            <div className="text-sm text-primary-foreground/80">Total Earned</div>
          </div>
        </div>

        {/* Referral Link */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-foreground">Your Referral Link</h4>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 p-3 bg-muted rounded-lg border border-border">
              <p className="text-sm text-muted-foreground break-all">{referralLink}</p>
            </div>
            <Button
              onClick={copyToClipboard}
              variant="outline"
              size="sm"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
            >
              <Copy className="h-4 w-4 mr-2" />
              {copied ? "Copied!" : "Copy"}
            </Button>
          </div>
        </div>

        {/* Share Button */}
        <div className="text-center">
          <Button className="btn-accent text-lg px-8 py-3 h-auto">
            <Share2 className="h-5 w-5 mr-2" />
            Share & Invite Friends
          </Button>
          <p className="text-sm text-muted-foreground mt-2">
            Earn 10% commission on every successful referral
          </p>
        </div>
      </div>
    </div>
  );
}