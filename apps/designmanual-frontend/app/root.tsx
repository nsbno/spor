import "./styles/style-overrides.css";

import { withEmotionCache } from "@emotion/react";
import { Brand, Language, SporProvider, themes } from "@vygruppen/spor-react";
import { type ReactNode } from "react";
import {
  type ActionFunctionArgs,
  data,
  isRouteErrorResponse,
  Links,
  type LinksFunction,
  type LoaderFunctionArgs,
  Meta,
  type MetaFunction,
  Outlet,
  Scripts,
  ScrollRestoration,
  type ShouldRevalidateFunction,
  useLoaderData,
  useLocation,
  useRouteError,
} from "react-router";

import { useInjectStyles } from "./emotion/emotion-client";
import { SanityVisualEditing } from "./features/SanityVisualEditing";
import { RootLayout } from "./root/layout/RootLayout";
import { SkipToContent } from "./root/layout/SkipToContent";
import { PageNotFound } from "./root/PageNotFound";
import { RootErrorBoundary } from "./root/setup/error-boundary/RootErrorBoundary";
import {
  getBrandFromCookie,
  setBrandInCookie,
} from "./utils/brand-cookie.server";
import { getInitialSanityData } from "./utils/initialSanityData.server";
import { isDraftMode, previewContext } from "./utils/sanity/preview";
import { urlBuilder } from "./utils/sanity/utils";

export const meta: MetaFunction<typeof loader> = ({ loaderData }) => {
  if (!loaderData || !loaderData.initialSanityData) {
    return [];
  }

  const { title, description, keywords, socialImage } =
    loaderData.initialSanityData.siteSettings;

  const meta = [
    { title },
    { name: "description", content: description },
    { name: "keywords", content: keywords.join(", ") },
    { name: "og:title", content: title },
    { name: "og:description", content: description },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];

  if (socialImage) {
    meta.push(
      {
        name: "og:image",
        content: urlBuilder.image(socialImage).width(1200).url(),
      },
      {
        name: "og:image:width",
        content: "1200",
      },
      {
        name: "og:image:height",
        content: "600",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content: urlBuilder.image(socialImage).width(1200).url(),
      },
    );
  }

  return meta;
};

export const links: LinksFunction = () => {
  const fontNames = [
    "VyDisplay-Medium",
    "VySans-Regular",
    "VySans-Light",
    "VySans-Bold",
  ];

  const fonts = fontNames.map((fontName) => ({
    rel: "preconnect",
    href: `https://www.vy.no/styles/font/${fontName}.woff2`,
    as: "font",
    type: "font/woff2",
  }));

  return [
    {
      rel: "icon",
      href: "/favicon.ico",
      type: "image/x-icon",
    },
    ...fonts,
  ];
};

export const loader = async ({ request, params }: LoaderFunctionArgs) => {
  const draftMode = await isDraftMode(request);
  const initialSanityData = await getInitialSanityData(draftMode);
  const brand = await getBrandFromCookie(request.headers.get("cookie") ?? "");

  const isMac = /Mac|iPod|iPhone|iPad/.test(
    request.headers.get("user-agent") ?? "",
  );

  const slug = params.slug || "";

  const domain = request.headers.get("host") ?? "";

  const { preview } = await previewContext(request.headers);

  const readToken = import.meta.env.VITE_SANITY_SECRET;

  const ENV = {
    PUBLIC_SANITY_PROJECT_ID: process.env.VITE_SANITY_TOKEN,
    PUBLIC_SANITY_DATASET: process.env.VITE_ENVIRONMENT,
    PUBLIC_SANITY_STUDIO_URL: process.env.VITE_SANITY_STUDIO_URL,
  };

  return {
    initialSanityData,
    cookies: request.headers.get("cookie") ?? "",
    brand,
    isMac,
    domain,
    slug,
    isPreview: preview,
    preview,
    ENV,
    readToken,
    env: process.env.VITE_ENVIRONMENT || "dev",
  };
};

/**
 * The root data doesn't depend on the path, so don't reload it on navigation.
 * Form submissions, explicit revalidation and draft previews still reload it.
 */
export const shouldRevalidate: ShouldRevalidateFunction = ({
  currentUrl,
  nextUrl,
  formMethod,
  defaultShouldRevalidate,
}) => {
  const isNavigation = !formMethod && currentUrl.href !== nextUrl.href;
  const involvesDrafts = [currentUrl, nextUrl].some(
    (url) => url.searchParams.get("sanity-preview-perspective") === "drafts",
  );
  return isNavigation && !involvesDrafts ? false : defaultShouldRevalidate;
};

/**
 * The error boundary shown if no other error boundary catches the error
 */
export function ErrorBoundary() {
  const error = useRouteError();
  if (isRouteErrorResponse(error) && error.status === 404) {
    return (
      <Document title="Fant ikke siden!">
        <RootLayout>
          <PageNotFound />
        </RootLayout>
      </Document>
    );
  }
  return (
    <Document title="Feil oppstod">
      <RootErrorBoundary error={error} />
    </Document>
  );
}

type DocumentProps = {
  children: ReactNode;
  title?: string;
  brand?: Brand;
};

const Document = withEmotionCache(
  ({ children, brand, title }: DocumentProps, emotionCache) => {
    const isPreview = useLoaderData<typeof loader>().isPreview;
    const ENV = useLoaderData<typeof loader>().ENV;
    const loaderData = useLoaderData<typeof loader>();

    useInjectStyles(emotionCache);

    const location = useLocation();
    const selectedLanguage = location.pathname.startsWith("/spor")
      ? "en-gb"
      : "nb";

    return (
      <html lang={selectedLanguage} style={{ scrollBehavior: "smooth" }}>
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width,initial-scale=1" />
          {title ? <title>{title}</title> : null}
          <Meta />
          <Links />
          <meta
            name="emotion-insertion-point"
            content="emotion-insertion-point"
          />

          <script
            // Prevent CSP nonce issues if applicable
            dangerouslySetInnerHTML={{
              __html: `window.__ENV__ = { VITE_ENVIRONMENT: "${loaderData.env || ""}" };`,
            }}
          />
        </head>
        <body style={{ overflowX: "hidden" }}>
          <SporProvider
            language={Language.NorwegianBokmal}
            theme={themes[brand ?? "VyDigital"]}
          >
            <SkipToContent />
            {children}
          </SporProvider>
          <ScrollRestoration />
          <Scripts />
          {isPreview && <SanityVisualEditing />}
          <script
            dangerouslySetInnerHTML={{
              __html: `window.ENV = ${JSON.stringify(ENV)}`,
            }}
          />
        </body>
      </html>
    );
  },
);

export default function App() {
  const loaderData = useLoaderData<typeof loader>();

  return (
    <Document brand={loaderData.brand as Brand}>
      <RootLayout>
        <Outlet />
      </RootLayout>
    </Document>
  );
}

export const action = async ({ request }: ActionFunctionArgs) => {
  const formData = await request.formData();
  const brandString = formData.get("brand") as string;
  const brand = parseStringToBrand(brandString);
  if (!brand) {
    return data({ error: "Brand is required" }, { status: 400 });
  }

  return data(
    { status: "ok" },
    { status: 200, headers: { "Set-Cookie": await setBrandInCookie(brand) } },
  );
};

function parseStringToBrand(input: string): Brand | undefined {
  if (Object.values(Brand).includes(input as Brand)) {
    return input as Brand;
  }
  return undefined;
}
