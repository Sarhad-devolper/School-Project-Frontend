"use client";

export default function FormModal({
  show,
  onClose,
  onSubmit,
  title,
  fields,
}) {
  if (!show) return null;

  return (
    // OVERLAY
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center p-4">
      
      {/* MODAL */}
      <div
        className="
          bg-white 
          text-black
          p-6 rounded-2xl 
          w-full max-w-md 
          shadow-xl
        "
      >
        <h2 className="text-2xl font-bold mb-4">
          {title}
        </h2>

        {/* INPUTS */}
        {fields.map((field, i) => (
          <input
            key={i}
            placeholder={field.placeholder}
            type={field.type || "text"}
            value={field.value}
            onChange={field.onChange}
            className="
              border dark:border-gray-600
              bg-white dark:bg-gray-700
              p-3 w-full mb-3 rounded
            "
          />
        ))}

        {/* BUTTONS */}
        <div className="flex flex-col sm:flex-row justify-end gap-2">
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
            onClick={onSubmit}
            className="
              w-full sm:w-auto
              px-4 py-2 
              bg-green-500 hover:bg-green-600 
              text-white rounded transition
            "
          >
            Submit
          </button>
        </div>
      </div>

    </div>
  );
}