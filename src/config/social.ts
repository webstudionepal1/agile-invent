export const socialConfig = {
  /**
   * Populate with verified official URLs when ready.
   * Empty strings are automatically omitted from public rendering.
   */
  linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "",
  github: process.env.NEXT_PUBLIC_SOCIAL_GITHUB || "",
  x: process.env.NEXT_PUBLIC_SOCIAL_X || "",
  youtube: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE || "",
  instagram: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || "",
} as const;

export function getActiveSocialLinks() {
  return [
    { key: "linkedin", label: "LinkedIn", href: socialConfig.linkedin },
    { key: "github", label: "GitHub", href: socialConfig.github },
    { key: "x", label: "X", href: socialConfig.x },
    { key: "youtube", label: "YouTube", href: socialConfig.youtube },
    { key: "instagram", label: "Instagram", href: socialConfig.instagram },
  ].filter((item) => Boolean(item.href));
}
