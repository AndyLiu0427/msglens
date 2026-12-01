import { describe, expect, it } from "vitest";
import { knownExtension } from "@/lib/email/useMessages";

describe("knownExtension", () => {
  it("keeps the extensions the viewer accepts", () => {
    expect(knownExtension("Invoice.MSG")).toBe("msg");
    expect(knownExtension("a.b.eml")).toBe("eml");
    expect(knownExtension("winmail.dat")).toBe("dat");
  });
  it("never returns part of the name", () => {
    expect(knownExtension("RE Offer - Jane Doe")).toBe("other");
    expect(knownExtension("contract.pdf")).toBe("other");
    expect(knownExtension("trailing.")).toBe("other");
  });
});
