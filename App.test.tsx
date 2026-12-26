import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { App } from "./App";

describe("App", () => {
  it("shows the product name and Arabic status", () => {
    const html = renderToString(<App />);
    expect(html).toContain("NEXORA");
    expect(html).toContain("قيد الإنشاء");
  });
});
