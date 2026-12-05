/** Public URL of the downloadable resume. Drop the file at public/resume.pdf to publish it. */
export const RESUME_URL = "/resume.pdf";

/** Download link that also pings Slack (see app/api/resume), then redirects to the PDF. Safe in client code. */
export const resumeDownload = (from: "home" | "about" | "footer") => `/api/resume?from=${from}`;
