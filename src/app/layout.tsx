
import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { Header } from '@/components/layout/header';
import { ParticleBackground } from '@/components/animated-background/particle-background';
import { PrivacyLink } from '@/components/layout/privacy-link';
import { Footer } from '@/components/layout/footer';

export const metadata: Metadata = {
  title: 'DepthX Innovations',
  description: 'Transforming scientific research into real-world patented innovation.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const faviconSvg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><style>@media(prefers-color-scheme:light){text{fill:hsl(224 64% 32%)}}@media(prefers-color-scheme:dark){text{fill:hsl(224 71% 70%)}}</style><text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' font-family='Inter, sans-serif' font-weight='700' font-size='95'>X</text></svg>`;
  const faviconDataUri = `data:image/svg+xml,${encodeURIComponent(faviconSvg)}`;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href={faviconDataUri} />
      </head>
      <body className="font-body antialiased bg-background text-foreground">
        <ThemeProvider>
            <ParticleBackground />
            <Header />
            <div className="relative z-10">{children}</div>
            <PrivacyLink />
            <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
