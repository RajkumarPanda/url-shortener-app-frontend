import z from "zod";

export const inputFieldSchema = z.object({
	originalUrl: z.url({ error: "Invalid URL" }),
});
