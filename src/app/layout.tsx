import type { Metadata } from 'next';
import { Rubik } from 'next/font/google';
import './globals.css';
import Navbar from './Navbar/Navbar';
import Footer from './Footer';
import SessionProvider from './SessionProvider';
import Head from 'next/head';
import Script from 'next/script';
import { APP_NAME, DOMAIN, AUTHOR } from '../../constants';

const fontFamily = Rubik({ subsets: ['latin'] });

// Define domain as a constant

export const metadata: Metadata = {
  title: `${APP_NAME} - Handmade Art and Paintings`,
  description: `Discover unique handmade art and paintings that spark imagination (${APP_NAME}).`,
  metadataBase: new URL(DOMAIN),
  openGraph: {
    images: [
      `${DOMAIN}/opengraph-image.png`,
      { url: `${DOMAIN}/opengraph-image.png` },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' style={{ backgroundColor: '#FEDBD0' }}>
      <Head>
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
        <title>{`${metadata.title}`}</title>
        <meta property='twitter:card' content='summary_large_image' />
        <meta
          property='twitter:image'
          content={`${DOMAIN}/opengraph-image.png`}
        />
        <meta name='description' content={metadata.description || ''} />
        <meta property='og:title' content={metadata.title?.toString() || ''} />
        <meta property='og:description' content={metadata.description || ''} />
        <meta property='og:image' content={`${DOMAIN}/opengraph-image.png`} />
        <meta property='og:image:type' content='image/png' />
        <meta
          property='og:image:url'
          content={`${DOMAIN}/opengraph-image.png`}
        />
        <meta
          property='og:image:secure_url'
          content={`${DOMAIN}/opengraph-image.png`}
        />
        <meta property='og:image:width' content='1200' />
        <meta property='og:image:height' content='630' />
        <meta property='og:url' content={DOMAIN} />
        <meta property='og:type' content='website' />
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <meta name='author' content={AUTHOR} />
        <meta
          name='keywords'
          content='TypeScript, e-commerce, painting, handmade, art, acrylic painting, canvas art'
        />
        <meta http-equiv='refresh' content='30' />
        <meta
          property='og:image:alt'
          content='Handmade art and paintings.'
        />
        <meta property='fb:app_id' content='433879415973046' />
      </Head>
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
