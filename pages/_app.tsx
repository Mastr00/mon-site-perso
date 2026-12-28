import '../styles/globals.css';
import '../styles/drawings.css';
import '../styles/layout.css';
import '../styles/portfolio.css';
import '../styles/project-story.css';
import '../styles/contact.css';
import '../styles/resume.css';
import '../styles/secondary.css';
import '../styles/dashboard.css';
import '../styles/pixel.css';
import '../styles/print.css';
import { UserProvider } from '@auth0/nextjs-auth0/client';
import { Gabarito } from 'next/font/google';
import NavBar from '@/components/layout/NavBar';
import Footer from '@/components/layout/Footer';
import { LanguageProvider } from '../context/LanguageContext';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

const gabarito = Gabarito({
  subsets: ['latin', 'latin-ext'],
  weight: 'variable',
  display: 'swap',
});

export default function App({ Component, pageProps }) {
  return (
    <UserProvider>
      <LanguageProvider>
        <style jsx global>{`
          :root {
            --font-gabarito: ${gabarito.style.fontFamily};
          }
        `}</style>
        <div className="site">
          <NavBar />
          <main>
            <Component {...pageProps} />
          </main>
          <Footer nextProject={pageProps.nextProject} />
        </div>
        <Analytics />
        <SpeedInsights />
      </LanguageProvider>
    </UserProvider>
  );
}
