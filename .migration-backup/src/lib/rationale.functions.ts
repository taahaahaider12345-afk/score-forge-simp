import { createServerFn } from "@tanstack/react-start";

export const getRationale = createServerFn({ method: "POST" })
  .inputValidator((input: {
    subject: string;
    topic: string;
    question: string;
    options: Record<string, string>;
    answer: string;
  }) => input)
  .handler(async ({ data }) => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) throw new Error("Missing LOVABLE_API_KEY");

    const optsText = (["A", "B", "C", "D"] as const)
      .map((k) => `${k}. ${data.options[k] ?? ""}`)
      .join("\n");

    const styleHint =
      data.subject === "Mathematics"
        ? "Show the key steps briefly with simple math notation (use $...$ for inline math)."
        : data.subject === "Physics"
          ? "State the relevant principle/formula and the brief calculation or reasoning. Use $...$ for math."
          : "Explain the grammar rule, vocabulary meaning, or reading inference clearly.";

    const prompt = `You are an expert tutor. Write a CONCISE rationale (2-4 short sentences, max ~70 words) explaining why option ${data.answer} is correct for this ${data.subject} MCQ. ${styleHint} Do not restate the question. Do not use markdown headings or bullet lists. Plain prose only.

Topic: ${data.topic}
Question: ${data.question}
${optsText}
Correct: ${data.answer}`;

    const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`AI gateway error ${res.status}: ${text.slice(0, 200)}`);
    }
    const json = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const rationale = json.choices?.[0]?.message?.content?.trim() ?? "";
    return { rationale };
  });