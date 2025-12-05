import { useState, useEffect } from "react";
import { Sidebar } from "@/components/Sidebar";
import { TaskItem } from "@/components/TaskItem";
import { TaskForm } from "@/components/TaskForm";
import { Button } from "@/components/ui/button";
import { Plus, Menu } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { format, isToday, isFuture } from "date-fns";
import { useLocation } from "wouter";
import { Task } from "@shared/schema";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function Home() {
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { isAuthenticated, isLoading: authLoading } = useAuth();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [isAuthenticated, authLoading, toast]);

  // Fetch tasks
  const { data: tasks = [], isLoading } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
    enabled: isAuthenticated,
    retry: false,
  });

  // Create task mutation
  const createMutation = useMutation({
    mutationFn: async (taskData: any) => {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(taskData),
      });
      if (!res.ok) {
        const error = await res.text();
        throw new Error(`${res.status}: ${error}`);
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      toast({ title: "Task created successfully" });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to create task",
        variant: "destructive",
      });
    },
  });

  // Update task mutation
  const updateMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: any }) => {
      const res = await fetch(`/api/tasks/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      if (!res.ok) {
        const error = await res.text();
        throw new Error(`${res.status}: ${error}`);
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to update task",
        variant: "destructive",
      });
    },
  });

  // Delete task mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/tasks/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const error = await res.text();
        throw new Error(`${res.status}: ${error}`);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      toast({ title: "Task deleted successfully" });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to delete task",
        variant: "destructive",
      });
    },
  });

  const getFilteredTasks = () => {
    const sorted = [...tasks].sort((a, b) => {
      if (a.completed === b.completed) {
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        return priorityOrder[a.priority as keyof typeof priorityOrder] - priorityOrder[b.priority as keyof typeof priorityOrder];
      }
      return a.completed ? 1 : -1;
    });

    if (location === "/today") {
      return sorted.filter(t => t.dueDate && isToday(new Date(t.dueDate)));
    }
    if (location === "/upcoming") {
      return sorted.filter(t => t.dueDate && isFuture(new Date(t.dueDate)));
    }
    return sorted;
  };

  const filteredTasks = getFilteredTasks();

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setIsTaskFormOpen(true);
  };

  const handleFormClose = (open: boolean) => {
    setIsTaskFormOpen(open);
    if (!open) setEditingTask(undefined);
  };

  const handleFormSubmit = (data: any) => {
    if (editingTask) {
      updateMutation.mutate({ id: editingTask.id, updates: data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleToggleComplete = (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      updateMutation.mutate({ id, updates: { completed: !task.completed } });
    }
  };

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id);
  };

  const getPageTitle = () => {
    switch (location) {
      case "/today": return "Today";
      case "/upcoming": return "Upcoming";
      default: return "Inbox";
    }
  };

  const getPageDate = () => {
    return format(new Date(), "EEEE, MMMM do");
  };

  if (authLoading || !isAuthenticated) {
    return null;
  }

  return (
    <div className="flex h-screen bg-background text-foreground">
      <div className="hidden md:block w-64">
        <Sidebar />
      </div>
      
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-border flex items-center justify-between px-6 bg-card/50 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden" data-testid="button-menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-64">
                <Sidebar className="border-none" onLinkClick={() => setIsMobileMenuOpen(false)} />
              </SheetContent>
            </Sheet>
            
            <div>
              <h1 className="text-xl font-bold tracking-tight" data-testid="text-page-title">{getPageTitle()}</h1>
              <p className="text-xs text-muted-foreground hidden sm:block" data-testid="text-page-date">{getPageDate()}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button onClick={() => setIsTaskFormOpen(true)} size="sm" className="gap-2" data-testid="button-add-task">
              <Plus className="h-4 w-4" /> 
              <span className="hidden sm:inline">Add Task</span>
            </Button>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-4 sm:p-6">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                Tasks <span className="text-muted-foreground font-normal text-sm" data-testid="text-task-count">({filteredTasks.filter(t => !t.completed).length})</span>
              </h2>
            </div>

            <div className="space-y-2">
              {isLoading ? (
                <div className="text-center py-12">
                  <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
                  <p className="mt-4 text-muted-foreground">Loading tasks...</p>
                </div>
              ) : (
                <AnimatePresence mode="popLayout">
                  {filteredTasks.length === 0 ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12 text-muted-foreground"
                      data-testid="text-empty-state"
                    >
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-muted mb-4">
                        <Plus className="h-6 w-6 opacity-50" />
                      </div>
                      <p>No tasks found. Create one to get started!</p>
                    </motion.div>
                  ) : (
                    filteredTasks.map(task => (
                      <TaskItem 
                        key={task.id} 
                        task={{
                          ...task,
                          dueDate: task.dueDate ? new Date(task.dueDate) : undefined,
                          createdAt: new Date(task.createdAt),
                        }}
                        onToggle={handleToggleComplete}
                        onDelete={handleDelete}
                        onEdit={handleEdit}
                      />
                    ))
                  )}
                </AnimatePresence>
              )}
            </div>
          </div>
        </div>
      </main>

      <TaskForm 
        open={isTaskFormOpen} 
        onOpenChange={handleFormClose}
        onSubmit={handleFormSubmit}
        initialData={editingTask ? {
          ...editingTask,
          dueDate: editingTask.dueDate ? new Date(editingTask.dueDate) : undefined,
          createdAt: new Date(editingTask.createdAt),
        } : undefined}
      />
    </div>
  );
}
