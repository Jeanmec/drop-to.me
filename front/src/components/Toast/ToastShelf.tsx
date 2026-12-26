"use client";

import { Toaster } from "sonner";
import { useIsPhoneWidth } from "@/hooks/useIsPhoneWidth";

const DESKTOP_MAX_TOASTS = 3;
const PHONE_MAX_TOASTS = 2;
const TOAST_GAP_PX = 10;
const PHONE_OFFSET = {
  top: "calc(var(--spacing) * 2.5)",
  right: "calc(var(--spacing) * 3)",
  left: "calc(var(--spacing) * 3)",
};
const DESKTOP_OFFSET = {
  top: "calc(var(--spacing) * 6)",
  right: "calc(var(--spacing) * 7)",
};

export default function ToastShelf() {
  const isPhoneWidth = useIsPhoneWidth();

  return (
    <Toaster
      position={isPhoneWidth ? "top-center" : "top-right"}
      expand
      visibleToasts={isPhoneWidth ? PHONE_MAX_TOASTS : DESKTOP_MAX_TOASTS}
      gap={TOAST_GAP_PX}
      offset={isPhoneWidth ? PHONE_OFFSET : DESKTOP_OFFSET}
      mobileOffset={PHONE_OFFSET}
    />
  );
}
