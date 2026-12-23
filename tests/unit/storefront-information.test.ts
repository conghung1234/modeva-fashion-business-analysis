import { describe, expect, it, vi } from "vitest";
import { informationDefinition, resolveInformation, type PublicationKey } from "../../src/lib/storefront-information";

describe("current storefront publication authority", () => {
  it.each<PublicationKey>(["about", "contact", "shipping", "returns"])("keeps the exact current published text for %s instead of replacing it with approved defaults", async key => {
    const publication = { title: "Nội dung mới do người có quyền công bố", version: "12", contentText: "Điều kiện hiện hành đã được điều chỉnh; giữ nguyên nguồn này." };
    const read = vi.fn().mockResolvedValue(publication);
    const result = await resolveInformation(informationDefinition(key)!, read);
    expect(read).toHaveBeenCalledExactlyOnceWith(key);
    expect(result).toMatchObject({ state: "published", title: publication.title, publication });
    if (result.state === "published") expect(result.publication).toBe(publication);
  });

  it("uses approved content only when the reader confirms no publication exists", async () => {
    const definition = informationDefinition("returns")!;
    const result = await resolveInformation(definition, async () => null);
    expect(result).toEqual({ state: "approved", definition, title: definition.title });
  });

  it("does not replace an unreadable current policy with potentially superseded defaults", async () => {
    const result = await resolveInformation(informationDefinition("returns")!, async () => { throw new Error("private connection detail must not escape"); });
    expect(result.state).toBe("unavailable");
    expect(result).not.toHaveProperty("publication");
    expect(JSON.stringify(result)).not.toContain("private connection");
  });

  it("does not require a database publication for a standalone website guide", async () => {
    const read = vi.fn().mockRejectedValue(new Error("unavailable"));
    const result = await resolveInformation(informationDefinition("privacy")!, read);
    expect(result.state).toBe("approved");
    expect(read).not.toHaveBeenCalled();
  });

  it("keeps another current policy available when one publication cannot be read", async () => {
    const current = { title: "Giao nhận hiện hành", contentText: "Thông tin được công bố", version: "8" };
    const read = async (key: PublicationKey) => { if (key === "returns") throw new Error("unavailable"); return current; };
    const [returns, shipping] = await Promise.all([resolveInformation(informationDefinition("returns")!, read), resolveInformation(informationDefinition("shipping")!, read)]);
    expect(returns.state).toBe("unavailable");
    expect(shipping).toMatchObject({ state: "published", publication: current });
  });
});
