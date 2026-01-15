import { motion } from "framer-motion";
import { FaTimes } from "react-icons/fa";

export default function Toast({ type, message, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 ${
        type === "success" ? "bg-emerald-600" : "bg-red-600"
      }`}
      role="alert"
      aria-live="assertive"
    >
      <span className="text-white text-sm">{message}</span>
      <button
        onClick={onClose}
        aria-label="Close notification"
        className="text-white"
      >
        <FaTimes />
      </button>
    </motion.div>
  );
}
