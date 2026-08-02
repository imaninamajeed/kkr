"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Bell, Maximize2, Minimize2, Moon, Search, Sun } from "lucide-react";
import { navItems } from "@/lib/nav";
import { usePresentationMode } from "@/components/presentation-mode";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export type NotificationItem = {
  id: string;
  tone: "danger" | "warning" | "success";
  title: string;
  detail: string;
};

const defaultNotifications: NotificationItem[] = [
  {
    id: "incident-spike",
    tone: "danger",
    title: "Incident spike detected",
    detail: "18 more incidents than yesterday",
  },
  {
    id: "evening-rush",
    tone: "warning",
    title: "Evening rush alert",
    detail: "Time lost projected at +24 min",
  },
  {
    id: "pipeline-healthy",
    tone: "success",
    title: "Data pipeline healthy",
    detail: "All national zones synced",
  },
];

const toneDotClass: Record<NotificationItem["tone"], string> = {
  danger: "bg-danger",
  warning: "bg-warning",
  success: "bg-success",
};

export function Topbar({
  searchPlaceholder = "Search anything...",
  notifications = defaultNotifications,
  userRole = "Administrator",
}: {
  searchPlaceholder?: string;
  notifications?: NotificationItem[];
  userRole?: string;
}) {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const { isPresenting, togglePresenting } = usePresentationMode();
  const [searchOpen, setSearchOpen] = useState(false);
  const [unread, setUnread] = useState(
    notifications.filter((n) => n.tone !== "success").length,
  );

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  if (isPresenting) {
    return (
      <div className="flex items-center justify-end border-b border-border bg-card px-4 py-2">
        <Button variant="outline" size="sm" onClick={togglePresenting}>
          <Minimize2 />
          Exit export view
        </Button>
      </div>
    );
  }

  return (
    <header className="flex flex-wrap items-center gap-3 border-b border-border bg-card px-4 py-3">
      <SidebarTrigger className="-ml-1" />

      <button
        type="button"
        onClick={() => setSearchOpen(true)}
        className="flex h-9 w-full max-w-sm items-center gap-2 rounded-md border border-input bg-background px-3 text-sm text-muted-foreground transition-colors hover:border-ring"
        aria-label="Search"
      >
        <Search className="size-4 shrink-0" />
        <span className="truncate">{searchPlaceholder}</span>
        <Kbd className="ml-auto hidden sm:inline-flex">⌘K</Kbd>
      </button>

      <CommandDialog open={searchOpen} onOpenChange={setSearchOpen}>
        <CommandInput placeholder="Jump to a dashboard..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Dashboards">
            {navItems.map((item) => (
              <CommandItem
                key={item.href}
                value={item.label}
                onSelect={() => {
                  setSearchOpen(false);
                  router.push(item.href);
                }}
              >
                <item.icon />
                {item.label}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>

      <div className="ml-auto flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={togglePresenting}>
          <Maximize2 />
          <span className="hidden sm:inline">Export view</span>
        </Button>

        <Button
          variant="outline"
          size="icon"
          aria-label="Toggle theme"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          <Sun className="hidden dark:block" />
          <Moon className="block dark:hidden" />
        </Button>

        <Popover>
          <PopoverTrigger
            render={
              <Button
                variant="outline"
                size="icon"
                aria-label="Notifications"
                className="relative"
              />
            }
          >
            <Bell />
            {unread > 0 ? (
              <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-danger" />
            ) : null}
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80 p-0">
            <div className="flex items-center justify-between border-b border-border px-3 py-2">
              <span className="text-sm font-semibold">Notifications</span>
              <Button
                variant="ghost"
                size="sm"
                className="h-auto p-0 text-xs font-medium text-muted-foreground hover:text-foreground"
                onClick={() => setUnread(0)}
              >
                Mark read
              </Button>
            </div>
            <ul>
              {notifications.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start gap-2.5 border-b border-border px-3 py-2.5 last:border-b-0"
                >
                  <span
                    className={`mt-1.5 size-2 shrink-0 rounded-full ${toneDotClass[item.tone]}`}
                    aria-hidden
                  />
                  <span className="min-w-0">
                    <span className="block text-sm font-medium">{item.title}</span>
                    <span className="block text-xs text-muted-foreground">
                      {item.detail}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </PopoverContent>
        </Popover>

        <div className="flex items-center gap-2 border-l border-border pl-2">
          <Avatar className="size-8">
            <AvatarFallback className="text-xs font-semibold">A</AvatarFallback>
          </Avatar>
          <div className="hidden leading-tight sm:block">
            <div className="text-sm font-semibold">admin</div>
            <div className="text-xs text-muted-foreground">{userRole}</div>
          </div>
        </div>
      </div>
    </header>
  );
}
