import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Nanu's Food Factory" },
      {
        name: "description",
        content:
          "Comforting Bengali home cooking in Bashundhara, Dhaka. Discover khichuri, kala bhuna, bhorta, thali and sweet finishes at Nanu's Food Factory.",
      },
      { name: "author", content: "Nanu's Food Factory" },
      { name: "theme-color", content: "#8a3412" },
      { property: "og:title", content: "Nanu's Food Factory" },
      {
        property: "og:description",
        content:
          "Comforting Bengali home cooking in Bashundhara, Dhaka. Discover khichuri, kala bhuna, bhorta, thali and sweet finishes at Nanu's Food Factory.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_BD" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Nanu's Food Factory" },
      {
        name: "twitter:description",
        content:
          "Comforting Bengali home cooking in Bashundhara, Dhaka. Discover khichuri, kala bhuna, bhorta, thali and sweet finishes at Nanu's Food Factory.",
      },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/8aefc528-7241-4aee-ad50-962b499b95e6/id-preview-1ada3e9a--62948aa6-79ca-4d2a-a300-0908dc71f0e9.lovable.app-1776603218539.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/8aefc528-7241-4aee-ad50-962b499b95e6/id-preview-1ada3e9a--62948aa6-79ca-4d2a-a300-0908dc71f0e9.lovable.app-1776603218539.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-BD">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}
