import type { TaskProps } from "./TaskProps";

export type OnBoardingTasksprops = {
    onProjects: () => void;
    currentView: string;
}

export type TaskBoardProps = {
  projectId: string;
  tasks: TaskProps[];
  onAddTask: (projectId: string, newTask: TaskProps) => void;
}