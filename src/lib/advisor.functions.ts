import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const Schema = z.object({
  image: z.string().regex(/^data:image\/(jpeg|png|webp);base64,/).max(4_000_000),
  style: z.string().trim().max(800).default(""),
});

export const recommendPanels = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Schema.parse(d))
  .handler(async ({ data }) => {
    const { runAdvisor } = await import("./advisor.server");
    return runAdvisor(data.image, data.style);
  });
