import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";

// Default to dark architectural copper theme (matches reference), honoring explicit saved light preference.
const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"){document.documentElement.classList.add("dark");}}catch(e){document.documentElement.classList.add("dark");}})();`;

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-5">
      <div className="max-w-md border border-edge bg-surface p-8 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-copper">Error 404</p>
        <h1 className="mt-3 font-display text-5xl font-bold text-paper">Not found</h1>
        <p className="mt-3 text-sm leading-relaxed text-paper-muted">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-7">
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-copper px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:bg-copper-bright"
          >
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    console.error("Route error boundary:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-5">
      <div className="max-w-md border border-edge bg-surface p-8 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-danger">Runtime</p>
        <h1 className="mt-3 font-display text-2xl font-semibold text-paper">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-paper-muted">
          Something went wrong while rendering. Try reloading or returning home.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center bg-copper px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:bg-copper-bright"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center border border-edge-strong px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-paper-muted transition-colors hover:border-copper hover:text-paper"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "Tirth Chankeshwara" },
      { name: "theme-color", content: "#0b0c0e" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Manrope:wght@400;500;600;700&family=Syne:wght@500;600;700;800&display=swap",
      },
      { rel: "icon", href: "/favicon.svg?v=2", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.ico?v=2", type: "image/x-icon" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=2" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full bg-ink font-sans text-paper">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
