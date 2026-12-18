import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact";

const valid = { name: "Asha", email: "asha@example.com", message: "Hello there" };

describe("contact form rules", () => {
  it("accepts a name, a valid email and a message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects an invalid email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
  it("rejects a blank name or message", () => {
    expect(contactSchema.safeParse({ ...valid, name: "   " }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: "" }).success).toBe(false);
  });
});
