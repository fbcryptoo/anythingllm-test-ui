
import fetch from "node-fetch";

export default async function handler(req, res) {
  const { path } = req.query;
  const url = `${process.env.ANYTHINGLLM_BASE_URL}/api/${path.join("/")}`;

  const response = await fetch(url, {
    method: req.method,
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.ANYTHINGLLM_API_KEY}`,
    },
    body: ["GET","HEAD"].includes(req.method) ? undefined : JSON.stringify(req.body),
  });

  const text = await response.text();
  try {
    res.status(response.status).json(JSON.parse(text));
  } catch {
    res.status(response.status).send(text);
  }
}
