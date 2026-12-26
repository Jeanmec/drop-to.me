import FileTransfer from "@/components/Forms/FileTransfer/FileTransfer";
import HomeNavigation from "@/components/Navigation/HomeNavigation";
import PeerOrbit from "@/components/Peers/PeerOrbit";
import RadarField from "@/components/Radar/RadarField";
import Splash from "@/components/Splash/Splash";
import { useHubMode } from "@/hooks/useHubMode";
import { usePeerOrbit } from "@/hooks/usePeerOrbit";
import { useRadarFrame } from "@/hooks/useRadarFrame";
import { useRadarMode } from "@/hooks/useRadarMode";
import Headline from "./Headline";
import HelpLink from "./HelpLink";
import HeroLinks from "./HeroLinks";
import SessionStatus from "./SessionStatus";

export default function Hero() {
  const hubMode = useHubMode();
  const radarMode = useRadarMode(hubMode);
  const { frame, observeFrame } = useRadarFrame();
  const orbit = usePeerOrbit(frame);

  return (
    <RadarField
      frame={frame}
      mode={radarMode}
      heldRings={orbit.heldRings}
      observeFrame={observeFrame}
    >
      <Headline>
        <SessionStatus mode={hubMode} />
      </Headline>
      {frame && <PeerOrbit frame={frame} orbit={orbit} />}
      <FileTransfer mode={hubMode} radarMode={radarMode} />
      <HeroLinks />
      <HelpLink />
      <HomeNavigation />
      <span
        data-avoid
        aria-hidden
        className="h-tab-bar pointer-events-none absolute inset-x-0 bottom-0 md:hidden"
      />
      <Splash />
    </RadarField>
  );
}
