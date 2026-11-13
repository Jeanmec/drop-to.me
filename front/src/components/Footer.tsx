import TextLink from "@/components/ui/TextLink";
import { env } from "@/env";

interface FooterProps {
  hasTermsLink: boolean;
}

export default function Footer({ hasTermsLink }: FooterProps) {
  const authorUrl = env.NEXT_PUBLIC_AUTHOR_GITHUB_URL;
  const sourceUrl = env.NEXT_PUBLIC_GITHUB_URL;

  return (
    <footer className="px-gutter text-muted pb-10 text-sm">
      <div className="border-line mx-auto flex max-w-270 flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t pt-5.5">
        <p className="flex flex-wrap gap-x-4.5">
          <span>Made by CLAVERIE Jean</span>
          <span>Free and open source</span>
        </p>
        <div className="-mx-2.5 flex flex-wrap gap-x-1">
          {authorUrl && (
            <TextLink href={authorUrl} isNewTab>
              My Github
            </TextLink>
          )}
          {sourceUrl && (
            <TextLink href={sourceUrl} isNewTab>
              Get the source code
            </TextLink>
          )}
          {hasTermsLink && (
            <TextLink href="/terms" isNewTab>
              Terms of use
            </TextLink>
          )}
        </div>
      </div>
    </footer>
  );
}
