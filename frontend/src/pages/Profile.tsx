import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { User, Edit, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

const Profile = () => {
  const [user, setUser] = useState<any>(null);
  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setUser(JSON.parse(stored));
  }, []);
  return (
    <SidebarProvider defaultOpen={false}>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        
        <div className="flex-1 flex flex-col">
          <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur">
            <div className="flex h-16 items-center justify-between px-4 lg:px-6">
              <div className="flex items-center space-x-4">
                <SidebarTrigger />
                <h1 className="text-2xl font-bold text-neon">Profile</h1>
              </div>
            </div>
          </header>

          <main className="flex-1 p-4 lg:p-6">
            <div className="max-w-2xl mx-auto">
              <div className="bg-gradient-card shadow-card rounded-xl p-6 border border-border">
                <div className="text-center mb-8">
                  <div className="relative inline-block">
                    <div className="w-24 h-24 rounded-full bg-gradient-primary flex items-center justify-center glow-neon">
                      <span className="text-2xl font-bold text-primary-foreground">{user?.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'U'}</span>
                    </div>
                    <Button size="icon" className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full btn-neon">
                      <Camera className="h-4 w-4" />
                    </Button>
                  </div>
                  <h2 className="text-2xl font-bold text-foreground mt-4">{user?.name || 'User'}</h2>
                  <p className="text-muted-foreground">ID: {user?.storeid || '-'}</p>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-foreground">Full Name</label>
                        <div className="mt-1 p-3 bg-muted rounded-lg border border-border">
                          <span className="text-foreground">{user?.name || 'User'}</span>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground">Email</label>
                        <div className="mt-1 p-3 bg-muted rounded-lg border border-border">
                          <span className="text-foreground">{user?.email || '-'}</span>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground">Phone</label>
                        <div className="mt-1 p-3 bg-muted rounded-lg border border-border">
                          <span className="text-foreground">{user?.mobile || '-'}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-foreground">User ID</label>
                        <div className="mt-1 p-3 bg-muted rounded-lg border border-border">
                          <span className="text-foreground">{user?.storeid || '-'}</span>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground">Sponsor ID</label>
                        <div className="mt-1 p-3 bg-muted rounded-lg border border-border">
                          <span className="text-foreground">{user?.sponsorId || '-'}</span>
                        </div>
                      </div>
                      {/* Remove Active Date, keep only Join Date */}
                      <div>
                        <label className="text-sm font-medium text-foreground">Join Date</label>
                        <div className="mt-1 p-3 bg-muted rounded-lg border border-border">
                          <span className="text-foreground">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '-'}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-6 border-t border-border">
                    <Button className="btn-neon">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Profile
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Profile;