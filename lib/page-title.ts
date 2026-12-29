import type { Metadata } from "next";
import { getT } from "./i18n-server";
import { translator } from "./i18n";

/** generateMetadata for a page: its own title in the visitor's language. `title` must be a text from the dictionaries. */
export const pageTitle = (title: (t: ReturnType<typeof translator>) => string) =>
  async (): Promise<Metadata> => ({ title: `${title(await getT())} | Drone Soccer` });
