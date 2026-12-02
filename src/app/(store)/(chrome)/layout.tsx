import { Suspense } from "react";
import { AntdRoot } from "@/components/antd-root";
import { StorefrontWithMenu } from "@/components/storefront-menu";

/**
 * Header is the client shell. The page, including the product photo, is earlier in the HTML
 * so the browser can paint it before the header script arrives. Flex order keeps the header on top.
 */
export default function ChromeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col pb-[calc(76px+env(safe-area-inset-bottom,0px))]" style={{ background: "#f0f3f8" }}>
      <main className="order-2 mx-auto w-full max-w-6xl flex-1 px-4 py-3">{children}</main>
      <Suspense fallback={<div aria-hidden className="order-1 shrink-0 xl:hidden" style={{ height: 116, background: "#153a7a" }} />}>
        <div className="order-1">
          <AntdRoot accent="sun" fill={false}>
            <StorefrontWithMenu shell="chrome" />
          </AntdRoot>
        </div>
      </Suspense>
    </div>
  );
}
