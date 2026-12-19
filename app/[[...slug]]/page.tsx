import { source } from '@/lib/source';
import {
  DocsPage,
  DocsBody,
  DocsDescription,
  DocsTitle,
} from 'fumadocs-ui/page';
import { MarkdownCopyButton, ViewOptionsPopover } from 'fumadocs-ui/layouts/docs/page';
import { notFound } from 'next/navigation';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Callout } from 'fumadocs-ui/components/callout';
import { InlineTOC } from 'fumadocs-ui/components/inline-toc';
import type { Metadata } from 'next';

export default async function Page(props: PageProps<'/[[...slug]]'>) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;
  // Markdown version served by app/llms.mdx, the root page is at /index.md
  const markdownUrl = page.url === '/' ? '/index.md' : `${page.url}.md`;
  const githubPath = `content/${page.path}`;
  const githubUrl = `https://github.com/xpipe-io/kickstartfx-docs/blob/master/${encodeURI(githubPath)}`;

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}
              tableOfContent={{
                style: 'clerk',
                single: false,
              }} editOnGithub={{
      owner: 'xpipe-io',
      repo: 'kickstartfx-docs',
      sha: 'master',
      path: githubPath,
    }}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription className="mb-0">{page.data.description}</DocsDescription>
      <div className="flex flex-row flex-wrap gap-2 items-center border-b pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover markdownUrl={markdownUrl} githubUrl={githubUrl} />
      </div>
      <DocsBody>
        <MDX components={{ ...defaultMdxComponents, Callout, InlineTOC }} />
      </DocsBody>
    </DocsPage>
  );
}

// Every doc page is known at build time. Unknown paths then get the prerendered not-found page,
// instead of a dynamic render that calls notFound() and only produces an empty error shell as HTML
export const dynamicParams = false;

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: PageProps<'/[[...slug]]'>): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: {
      url: `/${page.slugs.join('/')}`,
    },
  };
}
