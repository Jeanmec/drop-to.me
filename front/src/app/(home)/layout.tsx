import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import TabNotice from "@/components/TabNotice";
import ToastShelf from "@/components/Toast/ToastShelf";

interface HomeLayoutProps {
  children: ReactNode;
}

export default function HomeLayout({ children }: HomeLayoutProps) {
  return (
    <>
      <TabNotice />
      <div className="max-md:pb-tab-bar">
        {children}
        <Footer hasTermsLink />
      </div>
      <ToastShelf />
    </>
  );
}
