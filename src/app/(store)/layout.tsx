import { DesktopChrome } from "@/components/desktop-chrome";
import { DesktopSidebar } from "@/components/desktop-sidebar";
import { ShopFooter, ShopJsonLd } from "@/components/shop-seo";

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ShopJsonLd />
      <div className="min-h-dvh xl:flex xl:flex-col">
        {/* Page HTML comes first. On a desktop the chrome is painted above it with order. */}
        <div className="min-h-dvh xl:order-2 xl:mx-auto xl:grid xl:w-full xl:max-w-[1440px] xl:grid-cols-[260px_minmax(0,1fr)] xl:items-start xl:gap-6 xl:px-6 xl:py-6">
          <div className="min-h-dvh min-w-0 xl:col-start-2">{children}</div>
          <div className="hidden xl:col-start-1 xl:row-start-1 xl:block">
            <DesktopSidebar />
          </div>
        </div>
        <div className="xl:order-1">
          <DesktopChrome />
        </div>
      </div>
      <ShopFooter />
    </>
  );
}
