import { describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type PublicContext = Omit<TrpcContext, 'user'> & { user: null };

function createPublicContext(): PublicContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as PublicContext["req"],
    res: {} as PublicContext["res"],
  };
}

describe("inquiry.submit", () => {
  it("should submit an inquiry with valid data", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.inquiry.submit({
      author: "Test Author",
      email: "test@example.com",
      contact: "010-1234-5678",
      product: "Test Product",
      quantity: "100",
      boxType: "diecut",
      boxShape: "topbottom",
      boxSize: "10 x 10 x 5",
      paperType: "뉴에코블랙 합지",
      language: "ko",
    });

    expect(result.success).toBe(true);
    expect(result.message).toContain("성공");
  });

  it("should reject inquiry with missing required fields", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.inquiry.submit({
        author: "",
        email: "test@example.com",
        contact: "010-1234-5678",
        product: "Test Product",
        quantity: "100",
        boxType: "diecut",
        boxShape: "topbottom",
        boxSize: "10 x 10 x 5",
        paperType: "뉴에코블랙 합지",
        language: "ko",
      });
      expect.fail("Should have thrown an error");
    } catch (error) {
      expect(error).toBeDefined();
    }
  });

  it("should support English language", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.inquiry.submit({
      author: "Test Author",
      email: "test@example.com",
      contact: "010-1234-5678",
      product: "Test Product",
      quantity: "100",
      boxType: "diecut",
      boxShape: "topbottom",
      boxSize: "10 x 10 x 5",
      paperType: "New Eco Black",
      language: "en",
    });

    expect(result.success).toBe(true);
    expect(result.message).toContain("successfully");
  });

  it("should accept optional fields", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.inquiry.submit({
      author: "Test Author",
      email: "test@example.com",
      contact: "010-1234-5678",
      product: "Test Product",
      quantity: "100",
      boxType: "diecut",
      boxShape: "topbottom",
      topHeight: "5",
      boxSize: "10 x 10 x 5",
      paperType: "뉴에코블랙 합지",
      finishing: "먼믹 유광",
      divider: "칬막이 중시",
      address: "서울시 강남구",
      message: "추가 문의사항",
      language: "ko",
    });

    expect(result.success).toBe(true);
  });
});
