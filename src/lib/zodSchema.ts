import z from "zod";

export const inputFieldSchema = z.object({
	originalUrl: z.url({ error: "Invalid URL" }),
});

// Infer the type from inputFieldSchema
export type InputFieldType = z.infer<typeof inputFieldSchema>;
