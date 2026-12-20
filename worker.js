export default {
  async fetch(request) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Content-Type": "application/json; charset=utf-8",
    };
    const raw = new URL(request.url).searchParams.get("url") || "";
    const target = (raw.match(/https?:\/\/[^\s"'<>」]+/) || [])[0];
    if (!target) {
      return new Response(JSON.stringify({ error: "линк олдсонгүй" }), { status: 400, headers: cors });
    }
    try {
      const r = await fetch(target, {
        headers: {
          "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1",
          "Accept-Language": "zh-CN,zh;q=0.9",
        },
        redirect: "follow",
      });
      const html = await r.text();
      const meta = (p) =>
        (html.match(new RegExp('<meta[^>]+(?:property|name)=["\']' + p + '["\'][^>]+content=["\']([^"\']*)["\']', "i")) || [])[1] || "";
      const title = meta("og:title") || (html.match(/<title>([^<]*)<\/title>/i) || [])[1] || "";
      const image = meta("og:image");
      const price = meta("og:price");
      return new Response(JSON.stringify({ title, image, price, final_url: r.url }), { headers: cors });
    } catch (e) {
      return new Response(JSON.stringify({ error: String(e) }), { status: 500, headers: cors });
    }
  },
};
