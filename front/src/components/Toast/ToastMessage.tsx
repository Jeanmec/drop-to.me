import clsx from "clsx";
import type { ReactNode } from "react";
import Icon from "@/components/Icons/Icon";
import { NoticeTone } from "@/types/toast.t";
import ToastCard from "./ToastCard";

interface ToastMessageProps {
  tone: NoticeTone;
  message: string;
  detail?: string;
}

const toneClass = (tone: NoticeTone): string => {
  switch (tone) {
    case NoticeTone.SUCCESS:
      return "text-success";
    case NoticeTone.ERROR:
    case NoticeTone.WARNING:
      return "text-alert";
    case NoticeTone.INFO:
      return "text-accent";
  }
};

const renderToneIcon = (tone: NoticeTone): ReactNode => {
  switch (tone) {
    case NoticeTone.SUCCESS:
      return <Icon.check />;
    case NoticeTone.ERROR:
      return <Icon.exclamation />;
    case NoticeTone.INFO:
      return <Icon.information />;
    case NoticeTone.WARNING:
      return <Icon.warning />;
  }
};

export default function ToastMessage({
  tone,
  message,
  detail,
}: ToastMessageProps) {
  return (
    <ToastCard className="flex items-center gap-3 px-4 py-3">
      <span className={clsx("shrink-0 text-lg", toneClass(tone))}>
        {renderToneIcon(tone)}
      </span>
      <span className="grid min-w-0 wrap-anywhere">
        <b className="font-semibold">{message}</b>
        {detail && <span className="text-muted text-caption">{detail}</span>}
      </span>
    </ToastCard>
  );
}
