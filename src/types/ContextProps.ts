import type { ProjectProps } from "./ProjectProps";
import type { TaskProps } from "./TaskProps"

export type ContextTaskProps = {
    tasks: TaskProps[];
    addTask: (task: TaskProps) => void;
}

export type ContextProjectProps = {
    projects: ProjectProps[];
    addProject: (project: ProjectProps) => void;
}