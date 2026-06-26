import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  matcher: ["/", "/(mk|fr|es|de|el|sq|sr|en)/:path*"],
};
