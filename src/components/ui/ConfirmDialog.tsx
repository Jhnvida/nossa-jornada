import { Modal } from "./Modal";

interface ConfirmDialogProps {
    open: boolean;
    title: string;
    description: string;
    confirmLabel?: string;
    cancelLabel?: string;
    loading?: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}

export const ConfirmDialog = ({
    open,
    title,
    description,
    confirmLabel = "Excluir",
    cancelLabel = "Cancelar",
    loading = false,
    onConfirm,
    onCancel,
}: ConfirmDialogProps) => {
    return (
        <Modal
            open={open}
            onClose={onCancel}
            title={title}
            size="sm"
            footer={
                <>
                    <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={loading}>
                        {cancelLabel}
                    </button>
                    <button type="button" className="btn btn-danger-solid" onClick={onConfirm} disabled={loading}>
                        {loading ? "Excluindo…" : confirmLabel}
                    </button>
                </>
            }
        >
            <p style={{ fontSize: "14px", lineHeight: 1.6, color: "var(--text-secondary)" }}>{description}</p>
        </Modal>
    );
};
