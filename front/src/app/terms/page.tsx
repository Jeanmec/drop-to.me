import type { Metadata } from "next";
import Footer from "@/components/Footer";
import TermsHeader from "@/components/Terms/TermsHeader";
import TermsOfUse from "@/components/Terms/TermsOfUse";

export const metadata: Metadata = {
  title: "Terms of use | Drop to me",
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
};

export default function TermsPage() {
  return (
    <>
      <div className="px-gutter">
        <TermsHeader />
        <main>
          <TermsOfUse />
        </main>
      </div>
      <Footer hasTermsLink={false} />
    </>
  );
}
