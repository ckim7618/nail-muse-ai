// Vercel serverless function: keeps the Anthropic API key on the server.
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { system, userMsg } = req.body || {};
  if (typeof system !== "string" || typeof userMsg !== "string") {
    return res.status(400).json({ error: "Invalid request" });
  }
  if (userMsg.length > 500 || system.length > 6000) {
    return res.status(413).json({ error: "Request too large" });
  }

  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-5-5",
        max_tokens: 1000,
        system,
        messages: [{ role: "user", content: userMsg }],
      }),
    });
    res.status(r.status).json(await r.json());
  } catch (e) {
    res.status(502).json({ error: "Upstream request failed" });
  }
}
