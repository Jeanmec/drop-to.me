import InlineLink from "@/components/ui/InlineLink";
import PageSection from "@/components/ui/PageSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { env } from "@/env";
import QuestionItem from "./QuestionItem";

export default function Questions() {
  const sourceUrl = env.NEXT_PUBLIC_GITHUB_URL;

  return (
    <PageSection id="questions">
      <SectionHeading className="mb-5 max-md:mb-3">Questions</SectionHeading>
      <div className="divide-line divide-y">
        <QuestionItem
          title={`What is ${env.NEXT_PUBLIC_WEBSITE_NAME} ?`}
          isInitiallyOpen
        >
          <p>
            It sends files and messages between devices on the same network, in
            the browser.
          </p>
        </QuestionItem>
        <QuestionItem title="What data are collected?">
          <p>
            To connect your devices, the server uses your IP address, which
            tells it which devices share your network, and a random ID drawn by
            your browser. It keeps both in memory and saves neither. The site
            has no cookies and no trackers.
          </p>
          <p>
            For statistics, it counts connections, messages and files, with the
            size of each file. No server can read the files or messages you
            send. The <InlineLink href="/terms">terms of use</InlineLink> give
            the details.
          </p>
        </QuestionItem>
        <QuestionItem title="Is it secure?">
          <p>
            Files and messages are encrypted from one browser to the other, and
            travel through a relay that cannot read them. Nothing you send is
            stored on our servers.
          </p>
          <p>
            Anyone on the same network, or anyone who has your room code, shows
            up as a connected device: they receive what you send and can send
            you files. Check who is connected before sending, and only open
            files you were expecting.
          </p>
        </QuestionItem>
        <QuestionItem title="Is it like AirDrop?">
          <p>
            Yes, for devices on the same network. It runs in the browser, so a
            PC, an Android phone and a Mac can send files to each other without
            an account or anything to install.
          </p>
        </QuestionItem>
        <QuestionItem title="Is it free ?">
          <p>
            Yes. It is free and open source
            {sourceUrl && (
              <>
                , and the code is on{" "}
                <InlineLink href={sourceUrl}>GitHub</InlineLink>
              </>
            )}
            .
          </p>
        </QuestionItem>
      </div>
    </PageSection>
  );
}
