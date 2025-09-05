import type { TaskProps } from "./TaskProps";

export type ColumnTasksProps = {
    type: "pending" | "doing" | "completed";
    tasks: TaskProps[];
}