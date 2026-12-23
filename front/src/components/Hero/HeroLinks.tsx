import QuietZone from "@/components/ui/QuietZone";
import TextLink from "@/components/ui/TextLink";
import { useIsOffline } from "@/hooks/useIsOffline";
import { useSessionStore } from "@/stores/useSessionStore";

export default function HeroLinks() {
  const ip = useSessionStore((state) => state.ip);
  const isOffline = useIsOffline();

  return (
    <div className="absolute inset-x-0 bottom-4.5 mx-auto flex w-fit items-center gap-4 text-sm max-lg:bottom-18 max-md:hidden">
      <div data-avoid>
        {ip && !isOffline && (
          <QuietZone className="text-muted block">
            Your IP <b className="text-ink font-semibold tabular-nums">{ip}</b>
          </QuietZone>
        )}
      </div>
      <div data-avoid>
        <QuietZone className="flex gap-0.5">
          <TextLink href="#how">How does it work?</TextLink>
          <TextLink href="#questions">Questions</TextLink>
        </QuietZone>
      </div>
    </div>
  );
}
