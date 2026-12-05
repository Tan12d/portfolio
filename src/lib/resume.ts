import fs from "node:fs";
import path from "node:path";

// The URL helpers live in resume-url.ts so client components can use them without node:fs.
export { RESUME_URL, resumeDownload } from "./resume-url";

/** Server only: true once public/resume.pdf exists, so the site never links to a missing file. */
export const hasResume = () => fs.existsSync(path.join(process.cwd(), "public", "resume.pdf"));
