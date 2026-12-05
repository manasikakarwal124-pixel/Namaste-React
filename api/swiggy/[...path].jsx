module.exports = async function handler(req, res) {
  const { pathname, search } = new URL(req.url, "http://localhost");
  const target = pathname.replace(/^\/api\/swiggy\/?/, "");

  if (!/^(dapi|mapi)\//.test(target)) {
    return res.status(400).json({ error: "Path not allowed" });
  }

  try {
    const upstream = await fetch(`https://www.swiggy.com/${target}${search}`, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
        Referer: "https://www.swiggy.com/",
        Accept: "application/json, text/plain, */*",
      },
    });

    const body = await upstream.text();

    res.setHeader("Content-Type", upstream.headers.get("content-type") || "application/json");
    res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=300");
    return res.status(upstream.status).send(body);
  } catch (err) {
    return res.status(502).json({ error: "Upstream request failed" });
  }
};