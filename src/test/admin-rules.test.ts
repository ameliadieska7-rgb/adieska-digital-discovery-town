import { describe, expect, it } from "vitest";
import { buildRow, resources } from "@/components/admin/resources";

const shop = resources.find((r) => r.id === "shop")!;

describe("product form", () => {
  it("saves with only the four required fields", () => {
    const res = buildRow(shop, { name: "Worksheet A", checkout_url: "https://lynk.id/x", price: "25000", cover_url: "https://img/x.png" });
    expect("row" in res && res.row["price"]).toBe(25000);
  });
  it("rejects a missing checkout link", () => {
    expect(buildRow(shop, { name: "A", price: "1", cover_url: "https://x" })).toEqual({ error: "Link CO / Purchase URL wajib diisi" });
  });
  it("rejects a missing cover", () => {
    expect("error" in buildRow(shop, { name: "A", checkout_url: "https://x", price: "1" })).toBe(true);
  });
});
