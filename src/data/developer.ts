/**
 * Coding profiles page (/developer): platform links, plus the cards, badges and dashboards in
 * public/developer. Width and height are each file's pixel size (next/image needs them).
 */
import type { ComponentType } from "react";
import { Layers } from "lucide-react";
import { SiCodechef, SiDailydotdev, SiDevdotto, SiGeeksforgeeks, SiGithub, SiHackerrank, SiLeetcode, SiMedium, SiGravatar, SiNpm } from "react-icons/si";

export type DevImage = { src: string; title: string; alt: string; width: number; height: number };

/** Brand marks and colours: `light` / `dark` are tuned per theme so icons stay visible on both. */
export const BRAND: Record<string, { icon: ComponentType<{ className?: string }>; light: string; dark: string }> = {
  LeetCode: { icon: SiLeetcode, light: "#c77700", dark: "#ffa116" },
  GeeksforGeeks: { icon: SiGeeksforgeeks, light: "#2f8d46", dark: "#4cc766" },
  CodeChef: { icon: SiCodechef, light: "#6b4f3a", dark: "#c9a27c" },
  HackerRank: { icon: SiHackerrank, light: "#0a8a48", dark: "#2ee07a" },
  Codolio: { icon: Layers, light: "#d9480f", dark: "#ff8a3d" },
  "daily.dev": { icon: SiDailydotdev, light: "#2f2f2f", dark: "#e8e8e8" },
  GitHub: { icon: SiGithub, light: "#0a0a0a", dark: "#ffffff" },
  Medium: { icon: SiMedium, light: "#0a0a0a", dark: "#ffffff" },
  DEV: { icon: SiDevdotto, light: "#0a0a0a", dark: "#ffffff" },
  npm: { icon: SiNpm, light: "#cb3837", dark: "#ff5a52" },
  Gravatar: { icon: SiGravatar, light: "#1e8cbe", dark: "#4fb3e8" },
};

/** Problem-solving platforms. `codolio` is the platform key in Codolio's data, used for the live solved count. */
export const codingProfiles = [
  { name: "LeetCode", handle: "TANMOY_123", href: "https://leetcode.com/u/TANMOY_123", codolio: "LeetCode" },
  { name: "GeeksforGeeks", handle: "tanmoy6fh8", href: "https://www.geeksforgeeks.org/profile/tanmoy6fh8", codolio: "GeeksforGeeks" },
  { name: "CodeChef", handle: "tan_234", href: "https://www.codechef.com/users/tan_234", codolio: "CodeChef" },
  { name: "HackerRank", handle: "tanmoy234am", href: "https://www.hackerrank.com/profile/tanmoy234am", codolio: "HackerRank" },
] as const;

const d = (file: string, title: string, alt: string, width: number, height: number): DevImage => ({ src: `/developer/${file}`, title, alt, width, height });

export const devCards: DevImage[] = [
  d("profileCard.png", "Codolio problem-solving card", "Codolio card for Tanmoy Das (@Tan12d): 640 questions solved and 421 active days, with tags for Java, DSA, C, MySQL, JavaScript and Python", 1440, 2480),
  d("devCard.png", "Codolio developer card", "Codolio card for Tanmoy Das (@Tan12d): 449 active days and 3,179 GitHub contributions, with tags for Yacc, Java, CSS, C, Coq and Vue", 1440, 2480),
  d("dev_card_2.png", "daily.dev card", "daily.dev developer card for Tanmoy Das: reputation 10, longest streak 9, 63 posts read, tagged JavaScript, webdev, CSS, devtools and frontend", 648, 914),
];

export const leetcodeBadges: DevImage[] = [
  d("50_days.png", "50 Days Badge 2025", "LeetCode 50 Days badge: a green hexagon medal", 1080, 1080),
  d("100_days.png", "100 Days Badge 2025", "LeetCode 100 Days badge: a blue hexagon medal", 120, 120),
  d("200_days.png", "200 Days Badge", "LeetCode 200 Days badge: a purple hexagon medal", 360, 360),
  d("365_days.png", "365 Days Badge", "LeetCode 365 Days badge: a gold hexagon medal", 1080, 1080),
  d("2024-lg.png", "Annual Badge 2024", "LeetCode Annual Badge 2024: an orange and gold hexagon medal marked 2024", 360, 360),
  d("Top_SQL_50.png", "Top SQL 50", "LeetCode Top SQL 50 study plan badge: a cloud marked SQL", 360, 360),
  d("Introduction_to_Pandas_Badge.png", "Introduction to Pandas", "LeetCode Introduction to Pandas study plan badge marked PD", 360, 360),
];

export const leetcodeAwards: DevImage[] = [
  d("Leetcode_500_days.png", "500 Days Badge", "LeetCode congratulation letter to Tanmoy Das: 500 Days Badge, for submitting code on 500 or more days in total", 900, 1602),
  d("Leetcode_365_days.png", "365 Days Badge", "LeetCode congratulation letter to Tanmoy Das: 365 Days Badge, for submitting code on 365 or more days in total", 900, 1602),
  d("100_days_2025.png", "100 Days Badge 2025", "LeetCode congratulation letter to Tanmoy Das: 100 Days Badge 2025, for solving problems on 100 or more days in 2025", 900, 1602),
  d("Leetcode_50_days.png", "50 Days Badge 2025", "LeetCode congratulation letter to Tanmoy Das: 50 Days Badge 2025, for solving problems on 50 or more days in 2025", 900, 1602),
  d("Leetcode_2024.png", "Annual Badge 2024", "LeetCode congratulation letter to Tanmoy Das: Annual Badge 2024, for solving problems on 300 or more days in 2024", 900, 1602),
];

/** Certificates and badges (public/developer/certificates, made from content/certificates). Titles are as printed on each. */
export const certificates: DevImage[] = [
  d("certificates/gcloud-security-command-center.webp", "Google Cloud · Mitigate Threats and Vulnerabilities with Security Command Center", "Google Cloud skill badge, intermediate, Security: Mitigate Threats and Vulnerabilities with Security Command Center", 695, 470),
  d("certificates/gcloud-managed-prometheus.webp", "Google Cloud · Monitor Environments with Managed Service for Prometheus", "Google Cloud badge, Infrastructure Modernization: Monitor Environments with Google Cloud Managed Service for Prometheus", 614, 433),
  d("certificates/gcloud-cloud-storage-apis.webp", "Google Cloud · Use APIs to Work with Cloud Storage", "Google Cloud skill badge, Foundations: Use APIs to Work with Cloud Storage", 696, 442),
  d("certificates/gcloud-dataplex.webp", "Google Cloud · Get Started with Dataplex", "Google Cloud skill badge, Foundations: Get Started with Dataplex", 696, 463),
  d("certificates/gcloud-digital-transformation.webp", "Google Cloud · Digital Transformation with Google Cloud", "Google Cloud completion badge: Digital Transformation with Google Cloud", 642, 581),
  d("certificates/gcloud-arcade-trivia-apr-2025.webp", "Google Cloud Skills Boost · Arcade Trivia, April 2025 week 1", "Google Cloud Skills Boost Arcade Trivia badge for April 2025, week 1", 835, 649),
  d("certificates/dev-wecoded-2025.webp", "DEV · 2025 WeCoded Challenge completion badge", "DEV 2025 WeCoded Challenge completion badge, awarded for completing a prompt in the WeCoded Challenge", 575, 207),
  d("certificates/oasis-infobyte-internship.webp", "Oasis Infobyte · 1 month internship in Web Development and Designing", "Oasis Infobyte certificate of completion presented to Tanmoy Das for a one month internship in web development and designing, 2023", 1115, 788),
  d("certificates/tata-forage-data-visualisation.webp", "Tata × Forage · Data Visualisation: Empowering Business with Effective Insights", "Tata and Forage certificate of completion for Tanmoy Das: Data Visualisation, Empowering Business with Effective Insights, August 15th 2022", 1119, 792),
  d("certificates/great-learning-java.webp", "Great Learning · Java Basic Programs", "Great Learning Academy certificate of completion presented to Tanmoy Das for the free online course Java Basic Programs", 1120, 794),
];

export const githubImages: DevImage[] = [
  d("Github_contributions.png", "GitHub contributions, 2022 to 2025", "GitHub contribution calendars for Tan12d from 2022 to 2025, heaviest in 2024", 3204, 3312),
  d("git-wrapped-Tan12d.png", "Git Wrapped 2024", "Git Wrapped 2024 year in code for @Tan12d: 1,104 total commits, a 38 day longest streak, top language Java, most active in June", 788, 1388),
  d("github-wrapped.png", "GitHub Wrapped dashboard", "GitHub Wrapped dashboard for Tan12d: contribution calendar, streaks, language breakdown and contributions by month and weekday", 1903, 2050),
  d("github-wrapped1.png", "GitHub Wrapped, detailed", "Detailed GitHub Wrapped report for Tan12d with commit totals, a contribution timeline and activity charts", 2854, 4928),
];
