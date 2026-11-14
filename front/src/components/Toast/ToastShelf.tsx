"use client";

import { Toaster, type ToasterProps } from "sonner";
import { useIsPhoneWidth } from "@/hooks/useIsPhoneWidth";
import { useChatStore } from "@/stores/useChatStore";

const DESKTOP_MAX_TOASTS = 3;
const PHONE_MAX_TOASTS = 2;
const TOAST_GAP_PX = 10;

const pickPosition = (
  isPhoneWidth: boolean,
  isChatOpen: boolean,
): ToasterProps["position"] => {
  if (isPhoneWidth) {
    return "top-center";
  }
  return isChatOpen ? "bottom-left" : "bottom-right";
};

export default function ToastShelf() {
  const isPhoneWidth = useIsPhoneWidth();
  const isChatOpen = useChatStore((state) => state.isChatOpen);

  return (
    <Toaster
      position={pickPosition(isPhoneWidth, isChatOpen)}
      expand
      visibleToasts={isPhoneWidth ? PHONE_MAX_TOASTS : DESKTOP_MAX_TOASTS}
      gap={TOAST_GAP_PX}
      offset={{
        top: "calc(var(--spacing) * 2.5)",
        right: "calc(var(--spacing) * 7)",
        bottom: "calc(var(--spacing) * 20.5)",
        left: "calc(var(--spacing) * 7)",
      }}
      mobileOffset={{
        top: "calc(var(--spacing) * 2.5)",
        right: "calc(var(--spacing) * 3)",
        left: "calc(var(--spacing) * 3)",
      }}
    />
  );
}
