import { AppOverlays } from "@/components/app/app-overlays";
import { AppSidebar } from "@/components/app/app-sidebar";

export default function AppLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] lg:flex">
      <AppSidebar showMobile={false} />
      <div className="min-w-0 flex-1">
        {children}
        <AppOverlays />
      </div>
    </div>
  );
}
