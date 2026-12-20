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
      const idMatch =
        html.match(/[?&]id=(\d{8,})/) ||
        html.match(/\/i(\d{8,})\.htm/) ||
        html.match(/itemId["':= ]+(\d{8,})/i);
      return new Response(
        JSON.stringify({
          status: r.status,
          final_url: r.url,
          item_id: idMatch ? idMatch[1] : "",
          html_length: html.length,
          html_start: html.slice(0, 700),
        }),
        { headers: cors }
      );
    } catch (e) {
      return new Response(JSON.stringify({ error: String(e) }), { status: 500, headers: cors });
    }
  },
};
