import type { ReactNode } from "react";
import QuietZone from "@/components/ui/QuietZone";
import { env } from "@/env";

interface HeadlineProps {
  children: ReactNode;
}

export default function Headline({ children }: HeadlineProps) {
  return (
    <div className="pt-headline absolute inset-x-5 top-0 mx-auto max-w-190 text-center">
      <h1
        data-avoid
        className="font-display text-title max-md:text-title-phone max-xl:with-toast:opacity-0 splash-opening:invisible mx-auto w-fit font-extrabold whitespace-nowrap transition-opacity"
      >
        <QuietZone>{env.NEXT_PUBLIC_WEBSITE_NAME}</QuietZone>
      </h1>
      <p
        data-avoid
        className="text-muted text-lead max-md:text-label max-md:short:hidden md:max-xl:with-toast:opacity-0 mx-auto mt-3 w-fit max-w-140 text-balance transition-opacity max-md:mt-2 max-md:max-w-75"
      >
        <QuietZone>
          Share large files over your local network with websocket technology.
        </QuietZone>
      </p>
      <div
        role="status"
        data-avoid
        className="mx-auto mt-5.5 min-h-16.5 w-95 max-w-full max-md:mt-3.5 max-md:min-h-15.5"
      >
        {children}
      </div>
    </div>
  );
}
