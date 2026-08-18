import type { Metadata } from 'next';
import '../css/variables.css';
import Providers from './providers';

export const metadata: Metadata = {
    title: 'Token Dashboard',
    description: 'MUI theme mapped from design tokens',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="ko">
            <body>
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
