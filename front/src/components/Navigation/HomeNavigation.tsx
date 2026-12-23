import { useCallback, useState } from "react";
import Icon from "@/components/Icons/Icon";
import RoomModal from "@/components/Room/RoomModal";
import SettingsModal from "@/components/Settings/SettingsModal";
import { useChatStore } from "@/stores/useChatStore";
import { useRoomStore } from "@/stores/useRoomStore";
import { useSessionStore } from "@/stores/useSessionStore";
import NavigationButton from "./NavigationButton";
import UnreadBadge from "./UnreadBadge";

enum Panel {
  ROOM = "ROOM",
  SETTINGS = "SETTINGS",
}

export default function HomeNavigation() {
  const [openPanel, setOpenPanel] = useState<Panel | null>(null);
  const closePanel = useCallback(() => setOpenPanel(null), []);
  const roomCode = useRoomStore((state) => state.roomCode);
  const isRoomJoined = useSessionStore((state) => state.isRoomJoined);
  const isBrowserUnsupported = useSessionStore(
    (state) => state.isBrowserUnsupported,
  );
  const openChat = useChatStore((state) => state.openChat);
  const unreadCount = useChatStore((state) => state.unreadCount);

  return (
    <>
      <span
        aria-hidden
        className="h-tab-bar from-ground pointer-events-none fixed inset-x-0 bottom-0 z-9 bg-linear-to-t from-50% to-transparent md:hidden"
      />
      <nav
        aria-label="Room, settings and chat"
        className="max-md:bottom-tab-inset max-md:bg-panel max-md:shadow-float max-md:fixed max-md:inset-x-4 max-md:z-10 max-md:grid max-md:auto-cols-fr max-md:grid-flow-col max-md:rounded-full max-md:p-1"
      >
        <div
          data-avoid
          className="max-md:contents md:absolute md:bottom-6 md:left-7 md:z-6"
        >
          <NavigationButton
            icon={Icon.room}
            onClick={() => setOpenPanel(Panel.ROOM)}
          >
            <span className="md:hidden">Room</span>
            <span className="max-md:hidden">
              {roomCode && isRoomJoined ? (
                <>
                  Room{" "}
                  <b className="font-semibold tracking-wider">{roomCode}</b>
                </>
              ) : (
                "Enter a room"
              )}
            </span>
          </NavigationButton>
        </div>
        <div
          data-avoid
          className="max-md:contents md:absolute md:right-7 md:bottom-6 md:z-6 md:flex md:gap-2.5"
        >
          <NavigationButton
            icon={Icon.settings}
            onClick={() => setOpenPanel(Panel.SETTINGS)}
          >
            Settings
          </NavigationButton>
          {!isBrowserUnsupported && (
            <NavigationButton icon={Icon.chat} onClick={openChat}>
              Chat
              {unreadCount > 0 && <UnreadBadge count={unreadCount} />}
            </NavigationButton>
          )}
        </div>
      </nav>

      <RoomModal isOpen={openPanel === Panel.ROOM} onClose={closePanel} />
      <SettingsModal
        isOpen={openPanel === Panel.SETTINGS}
        onClose={closePanel}
      />
    </>
  );
}
