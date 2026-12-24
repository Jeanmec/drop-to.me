"use client";

import Chat from "@/components/Forms/Chat/Chat";
import Hero from "@/components/Hero/Hero";
import HowItWorks from "@/components/HowItWorks/HowItWorks";
import Questions from "@/components/Questions/Questions";
import Statistics from "@/components/Statistics/Statistics";
import { useNetworkSession } from "@/hooks/useNetworkSession";
import { useSessionStore } from "@/stores/useSessionStore";

export default function HomePage() {
  useNetworkSession();
  const isBrowserUnsupported = useSessionStore(
    (state) => state.isBrowserUnsupported,
  );

  return (
    <>
      <main>
        <Hero />
        <Statistics />
        <HowItWorks />
        <Questions />
      </main>
      {!isBrowserUnsupported && <Chat />}
    </>
  );
}
