import { Toast } from "../types";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

interface ToastContainerProps {
  toasts: Toast[];
  onRemoveToast: (id: string) => void;
}

export default function ToastContainer({ toasts, onRemoveToast }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  const getIcon = (type: "success" | "error" | "info") => {
    switch (type) {
      case "success":
        return <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 animate-bounce" />;
      case "error":
        return <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />;
      default:
        return <Info className="w-5 h-5 text-cyan-400 shrink-0" />;
    }
  };

  const getTheme = (type: "success" | "error" | "info") => {
    switch (type) {
      case "success":
        return "bg-emerald-950/80 border-emerald-500/30 text-emerald-100";
      case "error":
        return "bg-rose-950/80 border-rose-500/30 text-rose-100";
      default:
        return "bg-cyan-950/80 border-cyan-500/30 text-cyan-100";
    }
  };

  return (
    <div className="fixed top-24 right-4 z-[9999] flex flex-col gap-3 max-w-sm w-full pointer-events-none" id="toast_container">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto p-4 rounded-2xl border backdrop-blur-md flex items-start gap-3 shadow-2xl transition-all duration-300 animate-in slide-in-from-right-8 fade-in-20 text-sm`}
          id={`toast_msg_${toast.id}`}
        >
          <div className={`p-1 rounded-lg ${getTheme(toast.type)} border`}>
            {getIcon(toast.type)}
          </div>
          
          <div className="flex-1 pt-1 text-slate-200 font-medium">
            {toast.message}
          </div>

          <button
            onClick={() => onRemoveToast(toast.id)}
            className="text-slate-500 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/5 cursor-pointer shrink-0"
            aria-label="Remove toast notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
