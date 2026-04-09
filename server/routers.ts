import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { createInquiry } from "./db";
import { notifyOwner } from "./_core/notification";

export const appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  inquiry: router({
    submit: publicProcedure
      .input(
        z.object({
          author: z.string().min(1, "작성자명은 중시입니다"),
          email: z.string().email("유효한 이메일 주소를 입력하세요"),
          contact: z.string().min(1, "연락처는 중시입니다"),
          product: z.string().min(1, "상품명은 필수입니다"),
          quantity: z.string().min(1, "수량은 필수입니다"),
          boxType: z.string().min(1, "제작형태는 필수입니다"),
          boxShape: z.string().min(1, "박스형태는 필수입니다"),
          topHeight: z.string().optional(),
          boxSize: z.string().min(1, "박스규격은 필수입니다"),
          paperType: z.string().min(1, "종이선택은 필수입니다"),
          finishing: z.string().optional(),
          divider: z.string().optional(),
          address: z.string().optional(),
          message: z.string().optional(),
          language: z.enum(["ko", "en"]).default("ko"),
        })
      )
      .mutation(async ({ input }) => {
        try {
          // Save inquiry to database
          await createInquiry(input);

          // Notify owner about new inquiry
          const notificationTitle = `새로운 주문제작 문의 (${input.language === "ko" ? "한국어" : "English"})`;
          const notificationContent = `
작성자: ${input.author}
이메일: ${input.email}
연락처: ${input.contact}
상품명: ${input.product}
수량: ${input.quantity}
제작형태: ${input.boxType}
박스형태: ${input.boxShape}
박스규격: ${input.boxSize}
종이선택: ${input.paperType}

추가 메시지: ${input.message || "없음"}`;

          await notifyOwner({
            title: notificationTitle,
            content: notificationContent,
          });

          return {
            success: true,
            message: input.language === "ko" ? "문의가 성공적으로 제출되었습니다." : "Your inquiry has been submitted successfully.",
          };
        } catch (error) {
          console.error("Failed to submit inquiry:", error);
          throw new Error(
            input.language === "ko"
              ? "문의 제출 중 오류가 발생했습니다."
              : "An error occurred while submitting your inquiry."
          );
        }
      }),
  }),
});

export type AppRouter = typeof appRouter;
