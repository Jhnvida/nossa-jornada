"use client";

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
                    <button
                        type="button"
                        className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-border bg-surface px-4 text-[13.5px] font-medium leading-none text-text transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-border-strong hover:not-disabled:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-45"
                        onClick={onCancel}
                        disabled={loading}
                    >
                        {cancelLabel}
                    </button>
                    <button
                        type="button"
                        className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-danger bg-danger px-4 text-[13.5px] font-medium leading-none text-on-primary transition-[background-color,color,border-color] duration-140 ease-out-smooth hover:not-disabled:border-danger-hover hover:not-disabled:bg-danger-hover disabled:cursor-not-allowed disabled:opacity-45"
                        onClick={onConfirm}
                        disabled={loading}
                    >
                        {loading ? "Excluindo…" : confirmLabel}
                    </button>
                </>
            }
        >
            <p className="text-sm leading-[1.6] text-text-secondary">{description}</p>
        </Modal>
    );
};
