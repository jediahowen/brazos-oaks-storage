'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Nav from './Nav';
import Footer from './Footer';
import { shouldHideMarketingChrome } from '@/lib/climate';

export default function SiteChrome({ children }) {
  const pathname = usePathname();
  const [hostname, setHostname] = useState('');

  useEffect(() => {
    setHostname(window.location.hostname);
  }, []);

  const hideChrome = shouldHideMarketingChrome(hostname, pathname);

  if (hideChrome) {
    return children;
  }

  return (
    <>
      <div className="site-chrome">
        <Nav />
      </div>
      <main>{children}</main>
      <div className="site-chrome">
        <Footer />
      </div>
    </>
  );
}
