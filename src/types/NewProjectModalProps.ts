export type NewProjectModalProps = {
    closeModal: () => void;
    overlay: React.RefObject<HTMLDivElement | null>;
    newCreateModal: React.RefObject<HTMLDialogElement | null>;
}