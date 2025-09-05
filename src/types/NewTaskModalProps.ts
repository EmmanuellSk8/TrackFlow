export type NewProjectModalProps = {
    closeModal: () => void;
    overlay: React.RefObject<HTMLDivElement | null>;
    newTaskModal: React.RefObject<HTMLDialogElement | null>;
}