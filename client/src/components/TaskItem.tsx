import { format } from "date-fns";
import { Calendar, Check, Flag, MoreHorizontal, Trash2 } from "lucide-react";
import { Task } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { motion } from "framer-motion";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
}

const priorityColors = {
  high: "text-priority-high border-priority-high",
  medium: "text-priority-medium border-priority-medium",
  low: "text-priority-low border-priority-low",
};

const priorityFlagColors = {
  high: "text-priority-high fill-priority-high/20",
  medium: "text-priority-medium fill-priority-medium/20",
  low: "text-priority-low fill-priority-low/20",
};

export function TaskItem({ task, onToggle, onDelete, onEdit }: TaskItemProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="group relative flex items-start gap-3 p-4 bg-card rounded-lg border border-border hover:border-primary/20 hover:shadow-sm transition-all"
    >
      <button
        onClick={() => onToggle(task.id)}
        className={cn(
          "mt-1 h-5 w-5 rounded-full border-2 flex items-center justify-center transition-colors",
          task.completed
            ? "bg-success border-success text-white"
            : `border-muted-foreground/40 hover:border-primary ${priorityColors[task.priority].split(" ")[1]}`
        )}
      >
        {task.completed && <Check className="h-3 w-3" />}
      </button>

      <div className="flex-1 min-w-0">
        <div className={cn("flex items-center gap-2", task.completed && "opacity-50")}>
          <span className={cn("font-medium text-sm", task.completed && "line-through text-muted-foreground")}>
            {task.title}
          </span>
        </div>
        
        {task.description && (
          <p className={cn("text-xs text-muted-foreground mt-1 line-clamp-2", task.completed && "line-through")}>
            {task.description}
          </p>
        )}

        <div className="flex items-center gap-3 mt-2">
          {task.dueDate && (
            <div className={cn(
              "flex items-center gap-1 text-xs",
              task.dueDate < new Date() && !task.completed ? "text-destructive" : "text-muted-foreground"
            )}>
              <Calendar className="h-3 w-3" />
              {format(task.dueDate, "MMM d")}
            </div>
          )}
          
          <div className={cn("flex items-center gap-1 text-xs", priorityFlagColors[task.priority])}>
            <Flag className="h-3 w-3" />
            <span className="capitalize">{task.priority}</span>
          </div>
        </div>
      </div>

      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit(task)}>
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem 
              className="text-destructive focus:text-destructive"
              onClick={() => onDelete(task.id)}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </motion.div>
  );
}
