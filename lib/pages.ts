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
    href: "/form-actions",
    title: "Form Actions Guide",
  },
  {
    href: "/ref-as-prop",
    title: "Ref As Prop Guide",
  },
  {
    href: "/metadata",
    title: "Metadata Tag Support",
  },
  {
    href: "/context",
    title: "Context Guide",
  },
  {
    href: "/activity-component",
    title: "Activity Component Guide",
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
  {
    href: "/use-deferred-value",
    title: "useDeferredValue Guide",
  },
  {
    href: "/ref-callback-cleanup-function",
    title: "Ref Callback Cleanup Function",
  },
];

export function getPageTitle(pathname: string) {
  return APP_PAGES.find((page) => page.href === pathname)?.title ?? "Page";
}
