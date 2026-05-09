"use client";

export default function ConfirmModal({
  show,
  onClose,
  onConfirm,
  message,
}) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center p-4">

      <div
        className="
          bg-white 
          text-black
          p-6 rounded-2xl 
          w-full max-w-sm 
          shadow-xl
        "
      >
        <h2 className="text-xl font-bold mb-4 text-center">
          {message || "Are you sure?"}
        </h2>

        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <button
            onClick={onClose}
            className="
              w-full sm:w-auto
              px-4 py-2 
              bg-gray-400 hover:bg-gray-500 
              text-white rounded transition
            "
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="
              w-full sm:w-auto
              px-4 py-2 
              bg-red-500 hover:bg-red-600 
              text-white rounded transition
            "
          >
            Yes, Delete
          </button>
        </div>
      </div>

    </div>
  );
}