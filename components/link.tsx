import NextLink from "next/link"
import type { ComponentProps } from "react"

/**
 * Link that does not load the target page in the background. Next.js does that for every
 * link that scrolls into view, which was about a third of this site's Vercel requests.
 * Pages still open quickly on click. Pass `prefetch` to opt back in for one link.
 */
export default function Link({ prefetch = false, ...props }: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={prefetch} {...props} />
}
