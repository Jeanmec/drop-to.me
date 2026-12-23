import Icon from "@/components/Icons/Icon";

export default function HelpLink() {
  return (
    <a
      href="#how"
      data-avoid
      aria-label="How does it work?"
      className="bg-raised with-toast:opacity-0 absolute top-2.5 right-3 z-6 grid size-11 place-items-center rounded-full transition-opacity md:hidden"
    >
      <Icon.help className="size-5.5" />
    </a>
  );
}
