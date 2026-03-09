export type AppPage = {
  href: string;
  title: string;
};

export const APP_PAGES: AppPage[] = [
  {
    href: "/",
    title: "Welcome",
  },
  {
    href: "/activity-component",
    title: "Activity Component Guide",
  },
  {
    href: "/activity-video-preload",
    title: "Activity + Video Preloading",
  },
  {
    href: "/use-effect-event",
    title: "useEffectEvent Guide",
  },
  {
    href: "/use-id",
    title: "useId Guide",
  },
  {
    href: "/use",
    title: "use Hook Guide",
  },
];

export function getPageTitle(pathname: string) {
  return APP_PAGES.find((page) => page.href === pathname)?.title ?? "Page";
}
