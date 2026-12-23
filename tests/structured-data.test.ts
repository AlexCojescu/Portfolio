import { describe, expect, it } from "vitest";
import {
  buildProfileStructuredData,
  serializeJsonLd,
} from "@/lib/structured-data";

describe("structured data (Person & ProfilePage)", () => {
  it("emits valid Schema.org ProfilePage and Person linked by @id", () => {
    const data = buildProfileStructuredData("https://www.alexandrucojescu.com");
    expect(data["@context"]).toBe("https://schema.org");
    expect(data["@graph"]).toHaveLength(2);

    const profilePage = data["@graph"].find(
      (node) => node["@type"] === "ProfilePage"
    );
    const person = data["@graph"].find((node) => node["@type"] === "Person");

    expect(profilePage).toBeDefined();
    expect(person).toBeDefined();
    expect(profilePage?.mainEntity).toEqual({ "@id": person?.["@id"] });
    expect(person?.name).toBe("Alexandru Cojescu");
    expect(person?.url).toBe("https://www.alexandrucojescu.com");
    expect(person?.sameAs).toContain("https://github.com/AlexCojescu");
    expect(person?.sameAs).not.toContain("https://github.com/alexcojsecu");
  });

  it("escapes < characters to prevent script tag breakout", () => {
    const serialized = serializeJsonLd({ note: "</script><script>alert(1)" });
    expect(serialized).not.toContain("</script>");
    expect(serialized).toContain("\\u003c/script>");
  });
});
