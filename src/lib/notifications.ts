import { useEffect } from "react";
import toast from "react-hot-toast";

type Kind = "success" | "error" | "warning" | "info";
function show(kind: Kind, message: string) {
  const options = {
    id: `admin:${kind}:${message}`,
    duration: kind === "error" ? 7000 : kind === "warning" ? 6000 : 5000,
    className: `admin-toast is-${kind}`,
  };
  return kind === "success"
    ? toast.success(message, options)
    : kind === "error"
      ? toast.error(message, options)
      : toast(message, options);
}
// Green success, red error, amber warning, blue info.
export const notify = {
  success: (message: string) => show("success", message),
  error: (message: string) => show("error", message),
  warning: (message: string) => show("warning", message),
  info: (message: string) => show("info", message),
};
export const clearNotifications = () => toast.remove();
// Mirror existing inline error/notice state as toasts.
export function useFeedback(error: string, notice = "") {
  useEffect(() => {
    if (error) notify.error(error);
  }, [error]);
  useEffect(() => {
    if (notice) notify.success(notice);
  }, [notice]);
}
