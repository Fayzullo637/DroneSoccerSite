import { pageTitle } from "@/lib/page-title";

export const generateMetadata = pageTitle((t) => t("Lessons"));

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
