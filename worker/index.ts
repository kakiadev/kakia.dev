// Redirects www and any other host to the apex, then serves the static build.
interface Env {
  ASSETS: Fetcher;
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (url.hostname !== "kakia.dev") {
      url.hostname = "kakia.dev";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(req);
  },
} satisfies ExportedHandler<Env>;
