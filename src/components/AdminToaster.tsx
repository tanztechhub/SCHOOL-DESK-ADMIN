import toast, { Toaster, ToastBar } from "react-hot-toast";
export function AdminToaster() {
  return (
    <Toaster
      position="top-right"
      gutter={10}
      containerClassName="admin-toaster"
      containerStyle={{ top: 12, right: 12, left: 12, zIndex: 2147483647 }}
      toastOptions={{
        duration: 5000,
        // Tone colors live in styles.css (.admin-toast.is-*).
        className: "admin-toast is-info",
        style: {
          background: "var(--toast-soft)",
          border: "1px solid var(--toast-line)",
          borderInlineStart: "4px solid var(--toast-tone)",
          color: "var(--ink)",
          fontFamily: "inherit",
          fontSize: 13,
          fontWeight: 600,
          lineHeight: 1.5,
          padding: "12px 14px",
          boxShadow: "0 8px 28px rgb(2 23 19 / 13%)",
          maxWidth: 420,
        },
        iconTheme: { primary: "var(--info)", secondary: "#ffffff" },
        success: {
          className: "admin-toast is-success",
          iconTheme: { primary: "var(--success)", secondary: "#ffffff" },
        },
        error: {
          duration: 7000,
          className: "admin-toast is-error",
          iconTheme: { primary: "var(--danger)", secondary: "#ffffff" },
        },
      }}
    >
      {(t) => (
        <ToastBar toast={t} position="top-right">
          {({ icon, message }) => (
            <>
              {t.type === "blank" ? (
                <span className="toast-tone-icon" aria-hidden="true">
                  {t.className?.includes("is-warning") ? "!" : "i"}
                </span>
              ) : (
                icon
              )}
              {message}
              <button
                type="button"
                className="toast-dismiss"
                aria-label="Dismiss notification"
                onClick={() => toast.dismiss(t.id)}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="m6 6 12 12M6 18 18 6" />
                </svg>
              </button>
            </>
          )}
        </ToastBar>
      )}
    </Toaster>
  );
}
