import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import Logo from '@/public/logo.svg';
import Image from 'next/image';

/**
 * Shared layout options, used by the docs layout in app/layout.tsx
 */
export function baseOptions(): BaseLayoutProps {
    return {
        nav: {
            title: (
                <>
                    <Image
                        alt="KickstartFX Logo"
                        src={Logo}
                        className="w-[20px] md:w-[22px] block"
                        aria-label="KickstartFX"
                    />
                    <span className="font-medium text-[15px]">KickstartFX</span>
                </>
            ),
            enabled: true,
        },
        // Shown as an icon button next to the theme switch in the sidebar footer
        githubUrl: 'https://github.com/xpipe-io/kickstartfx-docs',
    };
}
