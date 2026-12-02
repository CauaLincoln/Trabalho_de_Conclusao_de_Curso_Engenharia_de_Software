"use client";

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function DeleteConfirmModal({
  isOpen,
  onClose,
  onConfirm,
}: DeleteConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-2xl">
        <div className="text-center">
          <span className="text-2xl">⚠️</span>
          <h4 className="text-lg font-bold text-neutral-100 mt-2">Excluir Atividade?</h4>
          <p className="text-xs text-neutral-400 mt-1">Esta ação não poderá ser desfeita.</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 bg-neutral-850 hover:bg-neutral-800 text-neutral-300 font-semibold py-2.5 rounded-xl text-xs transition-all"
          >
            Cancelar
          </button>
          <button
            id="confirm-delete-btn"
            onClick={onConfirm}
            className="flex-1 bg-red-600 hover:bg-red-500 text-white font-semibold py-2.5 rounded-xl text-xs transition-all"
          >
            Excluir
          </button>
        </div>
      </div>
    </div>
  );
}
