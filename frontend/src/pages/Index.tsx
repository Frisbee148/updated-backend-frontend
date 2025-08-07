import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { UserCard } from "@/components/UserCard";
import { IncomeCard } from "@/components/IncomeCard";
import { PackageCards } from "@/components/PackageCards";
import { AffiliateSection } from "@/components/AffiliateSection";
import { Menu, Bell, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

const Index = () => {
  const [user, setUser] = useState<any>(null);
  const [availableFund, setAvailableFund] = useState(0);
  const [availableBalance, setAvailableBalance] = useState(0);
  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      const parsedUser = JSON.parse(stored);
      setUser(parsedUser);
      // Fetch accepted funds for availableFund
      fetch(`/api/fund/report/${parsedUser.storeid}`)
        .then((res) => res.json())
        .then((data) => {
          let totalAcceptedFund = 0;
          if (data.success && data.data && data.data.funds) {
            const acceptedFunds = data.data.funds.filter(
              (f: any) => f.status === "accepted"
            );
            totalAcceptedFund = acceptedFunds.reduce(
              (sum: number, f: any) => sum + (f.amount || 0),
              0
            );
            setAvailableFund(totalAcceptedFund);
          } else {
            setAvailableFund(0);
          }
          // Now fetch accepted withdrawals and subtract from availableBalance
          fetch(`/api/withdrawal/history/${parsedUser.storeid}`)
            .then((res) => res.json())
            .then((wdata) => {
              let totalAcceptedWithdrawal = 0;
              if (wdata.success && wdata.data && wdata.data.withdrawals) {
                const acceptedWithdrawals = wdata.data.withdrawals.filter(
                  (w: any) => w.status === "accepted"
                );
                totalAcceptedWithdrawal = acceptedWithdrawals.reduce(
                  (sum: number, w: any) => sum + (w.amount || 0),
                  0
                );
              }
              setAvailableBalance(50 - totalAcceptedWithdrawal);
            });
        });
    } else {
      setAvailableBalance(50);
      setAvailableFund(0);
    }
  }, []);
  return (
    <SidebarProvider defaultOpen={true}>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex h-16 items-center justify-between px-4 lg:px-6">
              <div className="flex items-center space-x-4">
                <div className="hidden md:flex md:items-center md:space-x-4">
                  <div>
                    <h1 className="text-2xl font-bold text-neon">
                      7X Upstox Dashboard
                    </h1>
                    <p className="text-sm text-muted-foreground">
                      Welcome back, {user?.name || "User"}!
                    </p>
                  </div>
                </div>
                <div className="md:hidden">
                  <h1 className="text-lg font-bold text-neon">7X Upstox</h1>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="ghost" size="icon" className="hover:bg-muted">
                  <Bell className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="hover:bg-muted">
                  <Settings className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </header>
          {/* Main Content */}
          <main className="flex-1 p-4 lg:p-6 space-y-6 overflow-auto">
            {/* User Card */}
            <UserCard
              availableFund={availableFund}
              availableBalance={availableBalance}
            />
            {/* Income Summary */}
            <IncomeCard />
            {/* Package Cards */}
            <PackageCards />
            {/* Affiliate Section */}
            <AffiliateSection />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Index;
