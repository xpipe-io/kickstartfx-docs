import type { Metadata } from 'next';

/**
 * Site-wide Open Graph and Twitter defaults. Next.js replaces nested fields like openGraph as a whole per segment
 * instead of merging them, so every segment that sets openGraph or twitter has to go through this.
 * Titles and descriptions are intentionally left out, Next.js fills them in from the page's own title and description
 */
export function createMetadata(override: Metadata): Metadata {
    return {
        ...override,
        openGraph: {
            siteName: 'KickstartFX',
            images: '/images/social.png',
            ...override.openGraph,
        },
        twitter: {
            card: 'summary_large_image',
            images: '/images/social.png',
            ...override.twitter,
        },
    };
}

/**
 * The public domain, used to resolve canonical and Open Graph URLs. VERCEL_URL can't be used for this,
 * as it is the unique URL of every single deployment, e.g. kickstartfx-docs-9b74813bo-xpipe.vercel.app
 */
export const baseUrl =
    process.env.NODE_ENV === 'development'
        ? new URL('http://localhost:3000')
        : new URL('https://kickstartfx.xpipe.io');
