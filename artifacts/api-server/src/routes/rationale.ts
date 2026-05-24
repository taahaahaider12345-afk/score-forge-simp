import { Router, type IRouter } from "express";
import { requireAuth } from "../middlewares/requireAuth";

const router: IRouter = Router();

router.post("/rationale", requireAuth, async (req, res, next): Promise<void> => {
  try {
    const { subject, topic, question, options, answer } = req.body;

    if (!subject || !topic || !question || !options || !answer) {
      res.status(400).json({ error: "Missing required fields" });
      return;
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      res.json({ rationale: "AI explanations are not configured on this server." });
      return;
    }

    const optsText = (["A", "B", "C", "D"] as const)
      .map((k) => `${k}. ${options[k] ?? ""}`)
      .join("\n");

    const styleHint =
      subject === "Mathematics"
        ? "Show the key steps briefly with simple math notation (use $...$ for inline math)."
        : subject === "Physics"
          ? "State the relevant principle/formula and the brief calculation or reasoning. Use $...$ for math."
          : "Explain the grammar rule, vocabulary meaning, or reading inference clearly.";

    const prompt = `You are an expert tutor. Write a CONCISE rationale (2-4 short sentences, max ~70 words) explaining why option ${answer} is correct for this ${subject} MCQ. ${styleHint} Do not restate the question. Do not use markdown headings or bullet lists. Plain prose only.

Topic: ${topic}
Question: ${question}
${optsText}
Correct: ${answer}`;

    let openAiResponse: Response;
    try {
      openAiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [{ role: "user", content: prompt }],
          max_tokens: 200,
        }),
        signal: AbortSignal.timeout(15_000),
      });
    } catch (fetchErr: any) {
      req.log?.warn({ err: fetchErr?.message }, "OpenAI fetch failed");
      res.status(503).json({ error: "Could not reach AI service. Please try again." });
      return;
    }

    if (!openAiResponse.ok) {
      const text = await openAiResponse.text().catch(() => "");
      req.log?.error({ status: openAiResponse.status }, `OpenAI error: ${text.slice(0, 200)}`);
      res.status(502).json({ error: "AI service returned an error." });
      return;
    }

    const json = (await openAiResponse.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const rationale = json.choices?.[0]?.message?.content?.trim() ?? "";
    res.json({ rationale });
  } catch (err) {
    next(err);
  }
});

export default router;
