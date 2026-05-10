import { Toast, Toaster, createToaster } from "@ark-ui/react/toast";
import { Portal } from "@ark-ui/react/portal";
import { X, MessageCircle } from "lucide-react";
import { useEffect } from "react";
import "./styles/WelcomeToast.css";

export const toaster = createToaster({
  placement: "bottom-end",
  gap: 16,
});

export const WelcomeToast = () => {
  useEffect(() => {
    // Show toast after a 2 second delay
    const timer = setTimeout(() => {
      toaster.create({
        title: "Let's build together!",
        description: "Do you wanna work with me to build your website?",
        type: "info",
        duration: 30000, // Stay visible for 30 seconds
      });
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Portal>
      <Toaster toaster={toaster}>
        {(toast) => (
          <Toast.Root className="welcome-toast-root">
            <Toast.Title className="welcome-toast-title">
              {toast.title}
            </Toast.Title>
            <Toast.Description className="welcome-toast-description">
              {toast.description}
              <div style={{ marginTop: "12px" }}>
                <a
                  href="https://wa.me/918281720896"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="welcome-toast-link"
                >
                  <MessageCircle size={16} />
                  Chat on WhatsApp
                </a>
              </div>
            </Toast.Description>
            <Toast.CloseTrigger className="welcome-toast-close">
              <X size={16} />
            </Toast.CloseTrigger>
          </Toast.Root>
        )}
      </Toaster>
    </Portal>
  );
};
