import { User, Calendar, DollarSign, CreditCard } from "lucide-react";
import { useEffect, useState } from "react";

export interface IUserCardProps {
  name?: string;
  userId?: string;
  sponsorId?: string;
  memberType?: string;
  activeDate?: string;
  availableFund?: number;
  availableBalance?: number;
}

export function UserCard({
  name,
  userId,
  sponsorId,
  memberType = "Member",
  activeDate = "-",
  availableFund = 0,
  availableBalance = 0,
}: IUserCardProps) {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    if (!name || !userId || !sponsorId) {
      const stored = localStorage.getItem("user");
      if (stored) setUser(JSON.parse(stored));
    }
  }, [name, userId, sponsorId]);

  const displayName = name || user?.name || "New User";
  const displayUserId = userId || user?.storeid || "-";
  const displaySponsorId = sponsorId || user?.sponsorId || "-";
  const displayActiveDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString()
    : "-";

  return (
    <div className="bg-gradient-card shadow-card rounded-xl p-6 border border-border">
      <div className="flex items-center space-x-4 mb-6">
        <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center glow-neon">
          <User className="h-8 w-8 text-primary-foreground" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-foreground">{displayName}</h2>
          <p className="text-sm text-muted-foreground">{memberType}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <User className="h-4 w-4 text-primary" />
            <span className="text-sm text-muted-foreground">User ID:</span>
            <span className="text-sm font-medium text-foreground">
              {displayUserId}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <User className="h-4 w-4 text-primary" />
            <span className="text-sm text-muted-foreground">Sponsor ID:</span>
            <span className="text-sm font-medium text-foreground">
              {displaySponsorId}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-primary" />
            <span className="text-sm text-muted-foreground">Active Date:</span>
            <span className="text-sm font-medium text-foreground">
              {displayActiveDate}
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gradient-primary rounded-lg glow-neon">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-4 w-4 text-primary-foreground" />
              <span className="text-sm text-primary-foreground">
                Available Balance
              </span>
            </div>
            <span className="text-lg font-bold text-primary-foreground">
              ₹{availableBalance}
            </span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gradient-secondary rounded-lg glow-accent">
            <div className="flex items-center space-x-2">
              <CreditCard className="h-4 w-4 text-accent-foreground" />
              <span className="text-sm text-accent-foreground">
                Available Fund
              </span>
            </div>
            <span className="text-lg font-bold text-accent-foreground">
              ₹{availableFund}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
