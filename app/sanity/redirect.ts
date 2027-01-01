import {permanentRedirect, redirect as temporaryRedirect} from "next/navigation";
import {getSanityRedirect} from "./queries";

/**
 * Resolves a Sanity-managed redirect for `sourcePath` and triggers the
 * corresponding Next.js 308/307 redirect when a valid rule exists.
 */
export async function resolveSanityRedirect(sourcePath: string): Promise<void> {
  const managedRedirect = await getSanityRedirect(sourcePath);

  if (!managedRedirect) {
    return;
  }

  const destination = managedRedirect.destination.trim();
  const hasControlChars = /[\r\n\t]/.test(destination);
  const isInternalPath =
    destination.startsWith("/") &&
    !destination.startsWith("//") &&
    !destination.includes("\\");
  const isHttpUrl = /^https?:\/\//i.test(destination);

  if (hasControlChars || (!isInternalPath && !isHttpUrl)) {
    return;
  }

  if (managedRedirect.status === "permanent") {
    permanentRedirect(destination);
  }

  temporaryRedirect(destination);
}
