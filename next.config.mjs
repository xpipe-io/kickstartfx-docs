import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
    reactStrictMode: true,
    // Don't let next dev generate an AGENTS.md with instructions for AI coding agents
    agentRules: false,
    async headers() {
        // The Markdown versions for AI agents would otherwise be indexed as duplicates of the HTML pages.
        // Agents can still fetch them, unlike with a robots.txt disallow. Pages served as Markdown via the Accept header
        // keep their HTML URL, which stays indexable
        const noindex = [{ key: 'X-Robots-Tag', value: 'noindex' }];
        return [
            { source: '/:path(.*)\\.md', headers: noindex },
            { source: '/llms.txt', headers: noindex },
            { source: '/llms-full.txt', headers: noindex },
        ];
    },
    async rewrites() {
        // Markdown versions of pages for AI agents, served by app/llms.mdx
        return [
            {
                // Paths already rewritten to llms.mdx must not match again, as the docs are at the root
                source: '/:path((?!llms\\.mdx/).*)\\.md',
                destination: '/llms.mdx/:path.md',
            },
        ];
    },
};

export default withMDX(config);
