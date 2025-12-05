import { Button } from "@/components/ui/button";
import { CheckSquare, CheckCircle, Calendar, Flag } from "lucide-react";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col items-center text-center space-y-8">
            <div className="h-16 w-16 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <CheckSquare className="h-9 w-9 text-primary-foreground" />
            </div>
            
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
                Welcome to TaskFlow
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                Organize your life with priority-based task management. 
                Simple, powerful, and designed for productivity.
              </p>
            </div>

            <div className="pt-4">
              <Button onClick={handleLogin} size="lg" className="text-lg px-8 py-6">
                Get Started
              </Button>
            </div>

            <div className="grid md:grid-cols-3 gap-8 pt-12 w-full">
              <div className="flex flex-col items-center space-y-3 p-6 rounded-lg bg-card border border-border hover:shadow-md transition-shadow">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Easy Task Management</h3>
                <p className="text-sm text-muted-foreground text-center">
                  Add, edit, and complete tasks with a single click
                </p>
              </div>

              <div className="flex flex-col items-center space-y-3 p-6 rounded-lg bg-card border border-border hover:shadow-md transition-shadow">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Flag className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Priority Levels</h3>
                <p className="text-sm text-muted-foreground text-center">
                  Organize tasks by high, medium, and low priority
                </p>
              </div>

              <div className="flex flex-col items-center space-y-3 p-6 rounded-lg bg-card border border-border hover:shadow-md transition-shadow">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Due Dates</h3>
                <p className="text-sm text-muted-foreground text-center">
                  Track deadlines and never miss an important task
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
