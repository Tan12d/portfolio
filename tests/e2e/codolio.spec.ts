import { expect, test } from "@playwright/test";
import { summarizeCodolio } from "@/lib/codolio";

const day = (iso: string) => String(Date.parse(iso) / 1000);

test("summarizes totals, merged active days and the best streak across platforms", () => {
  const s = summarizeCodolio({
    data: {
      platformProfiles: {
        platformProfiles: [
          {
            platform: "leetcode",
            totalQuestionStats: { totalQuestionCounts: 10, easyQuestionCounts: 4, mediumQuestionCounts: 5, hardQuestionCounts: 1 },
            badgeStats: { badgeList: [{}, {}] },
            dailyActivityStatsResponse: { submissionCalendar: { [day("2025-01-01")]: 2, [day("2025-01-02")]: 1, [day("2025-01-05")]: 0 } },
          },
          {
            platform: "codechef",
            totalQuestionStats: { totalQuestionCounts: 3, easyQuestionCounts: null, mediumQuestionCounts: null, hardQuestionCounts: null },
            badgeStats: null,
            // 01-02 overlaps LeetCode (counted once); 01-03 extends the streak to 3 days.
            dailyActivityStatsResponse: { submissionCalendar: { [day("2025-01-02")]: 4, [day("2025-01-03")]: 1, [day("2025-02-01")]: 1 } },
          },
          { platform: "hackerrank", totalQuestionStats: { totalQuestionCounts: 0 }, badgeStats: { badgeList: [{}] }, dailyActivityStatsResponse: null },
        ],
      },
    },
  });
  expect(s).toEqual({
    solved: 13, easy: 4, medium: 5, hard: 1,
    activeDays: 4, maxStreak: 3, awards: 3, lastActive: "2025-02-01",
    platforms: [{ name: "LeetCode", solved: 10 }, { name: "CodeChef", solved: 3 }],
  });
});

test("an empty or unexpected response gives zeros instead of throwing", () => {
  expect(summarizeCodolio({}).solved).toBe(0);
});
