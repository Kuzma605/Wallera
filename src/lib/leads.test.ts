import { describe, expect, it } from "vitest";
import { formatLeadMessage } from "./leads.server";

describe("formatLeadMessage", () => {
  it("includes key fields, WhatsApp link and escapes HTML", () => {
    const text = formatLeadMessage({
      name: "Айгерим <b>",
      phone: "+7 (747) 000-00-00",
      lead_type: "estimate",
      consent: true,
      estimated_area: 10.8,
      message: "ТВ-зона & рейки",
    });
    expect(text).toContain("Новая заявка WALLERA");
    expect(text).toContain("Расчёт");
    expect(text).toContain("Айгерим &lt;b&gt;");
    expect(text).toContain("https://wa.me/77470000000");
    expect(text).toContain("Площадь: 10.8 м²");
    expect(text).toContain("ТВ-зона &amp; рейки");
    expect(text).not.toContain("Бюджет");
  });
});
