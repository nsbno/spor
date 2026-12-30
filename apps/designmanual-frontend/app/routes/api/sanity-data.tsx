import { getInitialSanityData } from "~/utils/initialSanityData.server";
import { getClient } from "~/utils/sanity/client";

import { Route } from "./+types/sanity-data";

const normalizeQuery = (query: string) => query.replaceAll(/\s+/g, " ").trim();

// The queries in packages/spor-mcp-server, which calls this route. The query runs
// with our token, so nothing else is accepted. Published MCP versions keep
// sending these, so add new queries here before releasing them, and don't remove
// old ones.
const ALLOWED_QUERIES = new Set(
  [
    `*[
      _type == "article" &&
      category->slug.current == "components" &&
      slug.current != "overview"
    ] | order(title asc) {
      _id,
      title,
      "slug": slug.current,
      introduction,
      componentSections
    }`,
    `*[
      _type == "article" &&
      category->slug.current == "components" &&
      slug.current == $slug
    ] {
      _id,
      title,
      "slug": slug.current,
      introduction,
      componentSections
    }`,
    `*[_type == "component" && _id in $refs] | order(name asc) {
      _id,
      name,
      "slug": slug.current,
      props,
      content
    }`,
    `*[_type == "component" && lower(name) match $pattern] | order(name asc) {
      _id,
      name,
      "slug": slug.current,
      props,
      content
    }`,
  ].map((query) => normalizeQuery(query)),
);

export async function loader({ request }: Route.LoaderArgs) {
  const requestUrl = new URL(request.url);
  const mode = requestUrl.searchParams.get("mode");
  const query =
    requestUrl.searchParams.get("groq") || requestUrl.searchParams.get("query");
  const parametersRaw = requestUrl.searchParams.get("params");

  if (query) {
    if (!ALLOWED_QUERIES.has(normalizeQuery(query))) {
      throw new Response("Query not allowed", { status: 403 });
    }

    let parameters: Record<string, unknown> = {};
    if (parametersRaw) {
      try {
        const parsed = JSON.parse(parametersRaw);
        if (typeof parsed === "object" && parsed !== null) {
          parameters = parsed;
        } else {
          throw new Error("Invalid params payload");
        }
      } catch {
        throw new Response("Invalid 'params' JSON", { status: 400 });
      }
    }

    const data = await getClient().fetch(query, parameters, {
      perspective: "published",
      // Separates these from page traffic in Sanity's request logs
      tag: "mcp",
    });

    return Response.json({
      mode: "query",
      query,
      data,
    });
  }

  if (!mode || mode === "initial") {
    const data = await getInitialSanityData();
    return Response.json({
      mode: "initial",
      data,
    });
  }

  if (mode === "query") {
    throw new Response("Missing 'groq' or 'query' parameter", {
      status: 400,
    });
  }

  throw new Response("Unsupported mode. Use 'initial' or 'query'.", {
    status: 400,
  });
}
