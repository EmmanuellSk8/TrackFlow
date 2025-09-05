export type TaskProps = {
    id?: string
    title: string;
    description: string;
    NumberTask: number;
    priority: "low" | "medium" | "high"
    state: "pending" | "doing" | "completed"
}

export type TaskActionsProps = {
    closeModal: () => void;
    openDetailsTaskModal: () => void;
    onEdit?: () => void;
    onDelete?: () => void;
    onDetails?: () => void;
}