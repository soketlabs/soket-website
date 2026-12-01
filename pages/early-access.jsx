import RedirectPage from "@/components/RedirectPage";

// The EKA-1 waitlist is closed (2026-12-01): EKA-1's open weights are out.
// Old links to /early-access go to the Project EKA page instead. The form
// (components/EarlyAccessForm.jsx, data/early-access-content.js) is no longer
// used, so the built site doesn't contain the waitlist or its API address.
// The previous version of this page is in git history (commit 1d407ed).
export default function EarlyAccess() {
  return <RedirectPage to="/project-eka" />;
}
