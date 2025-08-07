import { TrendingUp, DollarSign, Users, Target, Package } from "lucide-react";

export function IncomeCard() {
  const incomeData = [
    { label: "Total Income", value: "₹1,25,000", icon: TrendingUp, color: "primary" },
    { label: "Today's Income", value: "₹2,500", icon: DollarSign, color: "accent" },
    { label: "Referral Income", value: "₹45,000", icon: Users, color: "primary" },
    { label: "Level Income", value: "₹35,000", icon: Target, color: "accent" },
    { label: "Package Amount", value: "₹10,000", icon: Package, color: "primary" },
  ];

  return (
    <div className="bg-gradient-card shadow-card rounded-xl p-6 border border-border">
      <h3 className="text-xl font-bold text-foreground mb-6 flex items-center">
        <TrendingUp className="h-6 w-6 text-primary mr-2" />
        Income Summary
      </h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {incomeData.map((item, index) => (
          <div
            key={index}
            className={`p-4 rounded-lg border border-border transition-smooth hover:scale-105 ${
              item.color === "primary" 
                ? "bg-gradient-primary glow-neon" 
                : "bg-gradient-secondary glow-accent"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <item.icon className={`h-5 w-5 ${
                item.color === "primary" ? "text-primary-foreground" : "text-accent-foreground"
              }`} />
              <span className={`text-xs font-medium ${
                item.color === "primary" ? "text-primary-foreground/80" : "text-accent-foreground/80"
              }`}>
                +12%
              </span>
            </div>
            <p className={`text-xs mb-1 ${
              item.color === "primary" ? "text-primary-foreground/70" : "text-accent-foreground/70"
            }`}>
              {item.label}
            </p>
            <p className={`text-lg font-bold ${
              item.color === "primary" ? "text-primary-foreground" : "text-accent-foreground"
            }`}>
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}