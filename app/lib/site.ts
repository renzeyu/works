export const siteUrl = "https://renzeyu.github.io/works";

export function absoluteSiteUrl(path: string) {
  return new URL(path.replace(/^\//, ""), `${siteUrl}/`).toString();
}
