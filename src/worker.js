const chunk = new Uint8Array(65536);
const head = { "cache-control": "no-store, no-transform" };

export default {
  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === "/api/ip") {
      const cf = req.cf || {};
      return Response.json({
        "IP address": req.headers.get("cf-connecting-ip"),
        "ISP": cf.asOrganization,
        "ASN": cf.asn,
        "City": cf.city,
        "Region": cf.region,
        "Country": cf.country,
        "Timezone": cf.timezone,
        "Latitude": cf.latitude,
        "Longitude": cf.longitude,
        "Edge server": cf.colo,
        "Protocol": cf.httpProtocol,
        "TLS": cf.tlsVersion,
      }, { headers: head });
    }
    if (url.pathname === "/api/ping") return new Response(null, { status: 204, headers: head });
    if (url.pathname === "/api/down") {
      crypto.getRandomValues(chunk);
      let left = 25e6;
      const body = new ReadableStream({
        pull(c) {
          const n = Math.min(left, chunk.length);
          c.enqueue(chunk.slice(0, n));
          left -= n;
          if (!left) c.close();
        },
      });
      return new Response(body, { headers: { ...head, "content-type": "application/octet-stream" } });
    }
    if (url.pathname === "/api/up" && req.method === "POST") {
      if (req.body) for await (const _ of req.body);
      return new Response(null, { status: 204, headers: head });
    }
    return new Response("Not found", { status: 404 });
  },
};
