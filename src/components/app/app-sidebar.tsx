"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, BriefcaseBusiness, ClipboardCheck, LayoutDashboard, Menu, Plus, Settings2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const navigation = [
  { href: "/dashboard", label: "总览", icon: LayoutDashboard },
  { href: "/jobs", label: "岗位看板", icon: BriefcaseBusiness },
  { href: "/reviews", label: "面试复盘", icon: ClipboardCheck },
  { href: "/insights", label: "数据洞察", icon: BarChart3 },
  { href: "/settings", label: "设置", icon: Settings2 },
];

function SidebarContent() {
  const pathname = usePathname();
  const openAddJobDrawer = useAppStore((state) => state.openAddJobDrawer);
  const openProfileDialog = useAppStore((state) => state.openProfileDialog);
  const profile = useAppStore((state) => state.profile);

  return (
    <div className="flex h-full flex-col bg-slate-50">
      <div className="border-b border-[var(--border)] p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--foreground)] text-sm font-semibold text-white">OP</div>
          <div>
            <p className="font-semibold text-[var(--foreground)]">OfferPilot</p>
            <p className="text-sm text-[var(--muted-foreground)]">本地优先求职工作台</p>
          </div>
        </div>
        <Button className="mt-5 w-full justify-start gap-2" onClick={() => openAddJobDrawer()}>
          <Plus className="h-4 w-4" />
          添加岗位
        </Button>
      </div>

      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--muted-foreground)] transition-colors hover:bg-white hover:text-[var(--foreground)]",
                  isActive && "border border-[var(--border)] bg-white text-[var(--foreground)]",
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </ScrollArea>

      <div className="mt-auto p-3">
        <Separator className="mb-3" />
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm hover:bg-white" onClick={openProfileDialog}>
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-white font-medium text-[var(--foreground)]">
            {profile.name.slice(0, 2).toUpperCase()}
          </div>
          <div className="flex-1">
            <p className="font-medium text-[var(--foreground)]">{profile.name}</p>
            <p className="text-xs text-[var(--muted-foreground)]">{profile.role}</p>
          </div>
          <Settings2 className="h-4 w-4 text-[var(--muted-foreground)]" />
        </button>
      </div>
    </div>
  );
}

export function AppSidebar({
  showDesktop = true,
  showMobile = true,
}: {
  showDesktop?: boolean;
  showMobile?: boolean;
}) {
  return (
    <>
      <aside className={cn("w-60 shrink-0 border-r border-[var(--border)]", showDesktop ? "hidden lg:block" : "hidden")}>
        <SidebarContent />
      </aside>
      <div className={showMobile ? "lg:hidden" : "hidden"}>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="h-9 w-9">
              <Menu className="h-4 w-4" />
              <span className="sr-only">打开导航</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0">
            <SheetHeader className="sr-only">
              <SheetTitle>导航</SheetTitle>
            </SheetHeader>
            <SidebarContent />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
