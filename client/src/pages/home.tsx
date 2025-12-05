import { useState } from "react";
import { useTasks } from "@/hooks/use-tasks";
import { Sidebar } from "@/components/Sidebar";
import { TaskItem } from "@/components/TaskItem";
import { TaskForm } from "@/components/TaskForm";
import { Button } from "@/components/ui/button";
import { Plus, Menu } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { format, isToday, isFuture } from "date-fns";
import { useLocation } from "wouter";
import { Task } from "@/lib/types";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Home() {
  const { tasks, addTask, updateTask, deleteTask, toggleComplete } = useTasks();
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const getFilteredTasks = () => {
    const sorted = [...tasks].sort((a, b) => {
      if (a.completed === b.completed) {
        // Sort by priority (high > medium > low)
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      }
      return a.completed ? 1 : -1;
    });

    if (location === "/today") {
      return sorted.filter(t => t.dueDate && isToday(t.dueDate));
    }
    if (location === "/upcoming") {
      return sorted.filter(t => t.dueDate && isFuture(t.dueDate));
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
      updateTask(editingTask.id, data);
    } else {
      addTask(data);
    }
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
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-64">
                <Sidebar className="border-none" onLinkClick={() => setIsMobileMenuOpen(false)} />
              </SheetContent>
            </Sheet>
            
            <div>
              <h1 className="text-xl font-bold tracking-tight">{getPageTitle()}</h1>
              <p className="text-xs text-muted-foreground hidden sm:block">{getPageDate()}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button onClick={() => setIsTaskFormOpen(true)} size="sm" className="gap-2">
              <Plus className="h-4 w-4" /> 
              <span className="hidden sm:inline">Add Task</span>
            </Button>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-4 sm:p-6">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                Tasks <span className="text-muted-foreground font-normal text-sm">({filteredTasks.filter(t => !t.completed).length})</span>
              </h2>
            </div>

            <div className="space-y-2">
              <AnimatePresence mode="popLayout">
                {filteredTasks.length === 0 ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12 text-muted-foreground"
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
                      task={task} 
                      onToggle={toggleComplete}
                      onDelete={deleteTask}
                      onEdit={handleEdit}
                    />
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>

      <TaskForm 
        open={isTaskFormOpen} 
        onOpenChange={handleFormClose}
        onSubmit={handleFormSubmit}
        initialData={editingTask}
      />
    </div>
  );
}
