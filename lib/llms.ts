import { llms } from 'fumadocs-core/source';
import { source } from '@/lib/source';

/**
 * Markdown versions of the docs for AI agents: /llms.txt, /llms-full.txt and <page>.md
 */
export const docsLlms = llms(source, {
    renderPage: async (page) => {
        const description = page.data.description ? `${page.data.description.trim()}\n\n` : '';
        return `# ${page.data.title} (${page.url})\n\n${description}${await page.data.getText('processed')}`;
    },
});
