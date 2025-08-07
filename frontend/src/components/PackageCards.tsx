import { Package, CheckCircle, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PackageCardProps {
  amount: number;
  isActivated: boolean;
  isPopular?: boolean;
}

function PackageCard({ amount, isActivated, isPopular, name }: PackageCardProps & { name: string }) {
  return (
    <div className={`relative bg-gradient-card shadow-card rounded-xl p-6 border transition-smooth hover:scale-105 ${
      isPopular ? "border-primary glow-neon" : "border-border"
    }`}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <span className="bg-gradient-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-medium glow-neon">
            Most Popular
          </span>
        </div>
      )}
      <div className="text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-primary flex items-center justify-center glow-neon">
          <Package className="h-8 w-8 text-primary-foreground" />
        </div>
        <h3 className="text-lg font-bold text-foreground mb-2">{name}</h3>
        <div className="text-3xl font-bold text-neon mb-4"> ₹{amount.toLocaleString()}</div>
        <div className="space-y-2 mb-6">
          <div className="flex items-center justify-center space-x-2">
            <CheckCircle className="h-4 w-4 text-accent" />
            <span className="text-sm text-muted-foreground">Daily ROI: 2%</span>
          </div>
          <div className="flex items-center justify-center space-x-2">
            <CheckCircle className="h-4 w-4 text-accent" />
            <span className="text-sm text-muted-foreground">Referral Bonus: 10%</span>
          </div>
          <div className="flex items-center justify-center space-x-2">
            <CheckCircle className="h-4 w-4 text-accent" />
            <span className="text-sm text-muted-foreground">Level Income: 5 Levels</span>
          </div>
        </div>
        {isActivated ? (
          <div className="flex items-center justify-center space-x-2 p-3 bg-gradient-secondary rounded-lg">
            <CheckCircle className="h-5 w-5 text-accent-foreground" />
            <span className="text-accent-foreground font-medium">Activated</span>
          </div>
        ) : (
          <Button className="w-full btn-neon">
            Activate ID
          </Button>
        )}
      </div>
    </div>
  );
}

export function PackageCards() {
  const packages = [
    { amount: 1000, isActivated: true, name: "Bronze" },
    { amount: 3000, isActivated: true, isPopular: true, name: "Silver" },
    { amount: 5000, isActivated: false, name: "Gold" },
    { amount: 10000, isActivated: false, name: "Platinum" },
  ];

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-foreground flex items-center">
        <Package className="h-6 w-6 text-primary mr-2" />
        Investment Packages
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {packages.map((pkg, index) => (
          <PackageCard
            key={index}
            amount={pkg.amount}
            isActivated={pkg.isActivated}
            isPopular={pkg.isPopular}
            name={pkg.name}
          />
        ))}
      </div>
    </div>
  );
}