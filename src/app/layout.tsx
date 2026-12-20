import type { Metadata, Viewport } from 'next';
import { Rubik } from 'next/font/google';
import './globals.css';
import Navbar from './Navbar/Navbar';
import Footer from './Footer';
import SessionProvider from './SessionProvider';
import Script from 'next/script';
import { APP_NAME, DOMAIN, AUTHOR } from '../../constants';

const fontFamily = Rubik({ subsets: ['latin'] });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: `${APP_NAME} - Handmade Art and Paintings`,
    template: `%s - ${APP_NAME}`,
  },
  description: `Discover unique handmade art and paintings that spark imagination (${APP_NAME}). Original artwork, acrylic paintings, and canvas art for sale.`,
  metadataBase: new URL(DOMAIN),
  authors: [{ name: AUTHOR }],
  keywords: [
    'handmade art',
    'image artwork',
    'original paintings',
    'art for sale',
    'acrylic painting',
    'canvas art',
    'fine art',
    'handmade paintings',
    APP_NAME,
    AUTHOR,
  ],
  alternates: {
    canonical: DOMAIN,
  },
  openGraph: {
    title: `${APP_NAME} - Handmade Art and Paintings`,
    description: `Discover unique handmade art and paintings that spark imagination (${APP_NAME}).`,
    url: DOMAIN,
    siteName: APP_NAME,
    type: 'website',
    images: [
      {
        url: `${DOMAIN}/opengraph-image.png`,
        width: 1200,
        height: 630,
        alt: 'Handmade art and paintings.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${APP_NAME} - Handmade Art and Paintings`,
    description: `Discover unique handmade art and paintings that spark imagination (${APP_NAME}).`,
    images: [`${DOMAIN}/opengraph-image.png`],
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    'fb:app_id': '433879415973046',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' style={{ backgroundColor: '#FEDBD0' }}>
      {/* Google tag (gtag.js) */}
      <Script
        async
        src='https://www.googletagmanager.com/gtag/js?id=G-2ECQCLSS2E'
      />
      <Script id='gtag-init'>
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', 'G-2ECQCLSS2E');
        `}
      </Script>
      <body className={fontFamily.className}>
        <SessionProvider>
          <Navbar />
          <main className='p-4 max-w-7xl m-auto min-w-[300px]'>{children}</main>
          <Footer />
        </SessionProvider>
        <Script
          id='merchantWidgetScript'
          src='https://www.gstatic.com/shopping/merchant/merchantwidget.js'
          strategy='afterInteractive'
        />
        <Script id='google-badge-setup' strategy='afterInteractive'>
          {`
            document.getElementById('merchantWidgetScript').addEventListener('load', function () {
              merchantwidget.start({
                merchant_id: 5496025545,
                position: 'BOTTOM_RIGHT'
              });
            });
          `}
        </Script>
      </body>
    </html>
  );
}

