import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";

export interface LocalAssetFlags {
  hasPortrait: boolean;
  hasResume: boolean;
  hasFullStackResume: boolean;
}

export function getLocalAssetFlags(): LocalAssetFlags {
  const pub = path.join(process.cwd(), "public");
  return {
    hasPortrait: existsSync(path.join(pub, "images", "portrait.jpg")),
    hasResume: existsSync(path.join(pub, "resume", "Aisha_Hassan_Resume.pdf")),
    hasFullStackResume: existsSync(
      path.join(pub, "resume", "Aisha_Hassan_FullStack_Resume.pdf")
    ),
  };
}
