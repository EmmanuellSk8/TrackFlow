import type { MouseEventHandler } from "react";
import type { TaskProps } from "./TaskProps";

export type ProjectProps = {
    id?: string;
    title: string;
    description: string;
    createdAt: Date;
    tasks?: TaskProps[];
    quantityCompletedTask: number;
    onOnBoardingTasks?: MouseEventHandler<HTMLDivElement>;
}

export type ProjectContextType = {
    projects: ProjectProps[];
    addProject: (title: string, description: string) => void;
    selectProject: (id: string | null) => void;
    currentProject: ProjectProps | null;
    addTaskToProject: (projectId: string, task: TaskProps) => void;
};