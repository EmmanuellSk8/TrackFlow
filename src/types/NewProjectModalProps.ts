export type NewProjectModalProps = {
    closeModal: () => void;
    overlay: React.RefObject<HTMLDivElement | null>;
    newProjectModal: React.RefObject<HTMLDialogElement | null>;
}