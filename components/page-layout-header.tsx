"use client";

import { usePathname, useRouter } from "next/navigation";

import { APP_PAGES, getPageTitle } from "@/lib/pages";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function PageLayoutHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const currentPath = APP_PAGES.some((page) => page.href === pathname)
    ? pathname
    : "/";

  return (
    <header className="border-b border-border/70 bg-background/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium tracking-[0.18em] text-muted-foreground uppercase">
            FE Stream March 12
          </p>
          <h1 className="text-2xl font-semibold tracking-tight">Playground Pages</h1>
          <p className="text-sm text-muted-foreground">
            Current page: {getPageTitle(currentPath)}
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm text-muted-foreground">Select page</span>
          <Select
            value={currentPath}
            onValueChange={(value) => {
              if (value !== pathname) {
                router.push(value);
              }
            }}
          >
            <SelectTrigger className="h-11 w-full min-w-64 px-3 text-sm sm:w-72">
              <SelectValue placeholder="Choose a page" />
            </SelectTrigger>
            <SelectContent position="popper" align="end">
              {APP_PAGES.map((page) => (
                <SelectItem key={page.href} value={page.href} className="text-sm">
                  {page.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </header>
  );
}
