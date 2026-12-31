interface ToastProps {
  message: string;
  show: boolean;
  className?: string;
}

export function Toast({ message, show, className = "" }: ToastProps) {
  return (
    <div
      role="status"
      className={`fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 rounded-xl bg-amber px-5 py-3 text-sm font-extrabold text-background shadow-[0_10px_30px_rgba(245,166,35,0.28)] transition-transform duration-300 ${show ? "translate-y-0" : "translate-y-32"} ${className}`}
    >
      {message}
    </div>
  );
}
