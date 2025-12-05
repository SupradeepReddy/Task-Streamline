import { Link, useLocation } from "wouter";
import { 
  Calendar, 
  CheckSquare, 
  Inbox, 
  LogOut, 
  Settings, 
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/hooks/useAuth";

interface SidebarProps {
  className?: string;
  onLinkClick?: () => void;
}

export function Sidebar({ className, onLinkClick }: SidebarProps) {
  const [location] = useLocation();
  const { user } = useAuth();

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  return (
    <div className={cn("h-full bg-sidebar border-r border-sidebar-border flex flex-col", className)}>
      <div className="p-4 flex items-center gap-2">
        <div className="h-8 w-8 bg-primary rounded-md flex items-center justify-center">
          <CheckSquare className="h-5 w-5 text-primary-foreground" />
        </div>
        <span className="font-bold text-lg tracking-tight">TaskFlow</span>
      </div>

      <div className="px-3 py-2 flex-1">
        <nav className="space-y-1">
          <Link href="/" onClick={onLinkClick}>
            <a 
              className={cn(
                "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                location === "/" 
                  ? "bg-sidebar-accent text-sidebar-accent-foreground" 
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50"
              )}
              data-testid="link-inbox"
            >
              <Inbox className="h-4 w-4" />
              Inbox
            </a>
          </Link>
          <Link href="/today" onClick={onLinkClick}>
            <a 
              className={cn(
                "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                location === "/today" 
                  ? "bg-sidebar-accent text-sidebar-accent-foreground" 
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50"
              )}
              data-testid="link-today"
            >
              <Calendar className="h-4 w-4" />
              Today
            </a>
          </Link>
          <Link href="/upcoming" onClick={onLinkClick}>
            <a 
              className={cn(
                "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                location === "/upcoming" 
                  ? "bg-sidebar-accent text-sidebar-accent-foreground" 
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50"
              )}
              data-testid="link-upcoming"
            >
              <Calendar className="h-4 w-4" />
              Upcoming
            </a>
          </Link>
        </nav>

        <Separator className="my-4" />

        <div className="px-3">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            Priorities
          </h3>
          <div className="space-y-1">
            <div className="flex items-center gap-3 px-3 py-2 text-sm text-sidebar-foreground">
              <div className="h-2 w-2 rounded-full bg-priority-high" />
              High Priority
            </div>
            <div className="flex items-center gap-3 px-3 py-2 text-sm text-sidebar-foreground">
              <div className="h-2 w-2 rounded-full bg-priority-medium" />
              Medium Priority
            </div>
            <div className="flex items-center gap-3 px-3 py-2 text-sm text-sidebar-foreground">
              <div className="h-2 w-2 rounded-full bg-priority-low" />
              Low Priority
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-sidebar-border">
        {user && (
          <div className="flex items-center gap-3 mb-4">
            <Avatar className="h-9 w-9 border border-border">
              <AvatarImage src={user.profileImageUrl || undefined} />
              <AvatarFallback>
                {user.firstName?.charAt(0) || user.email?.charAt(0) || "U"}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col flex-1 min-w-0">
              <span className="text-sm font-medium truncate" data-testid="text-username">
                {user.firstName && user.lastName 
                  ? `${user.firstName} ${user.lastName}`
                  : user.email || "User"}
              </span>
              {user.email && (
                <span className="text-xs text-muted-foreground truncate" data-testid="text-email">
                  {user.email}
                </span>
              )}
            </div>
          </div>
        )}
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8" data-testid="button-settings">
            <Settings className="h-4 w-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 text-muted-foreground hover:text-destructive"
            onClick={handleLogout}
            data-testid="button-logout"
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
