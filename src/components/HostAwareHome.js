'use client';

import { useEffect, useState } from 'react';
import ClimateLanding from '@/components/climate/ClimateLanding';
import { CLIMATE_META, isClimateHost } from '@/lib/climate';

export default function HostAwareHome({ children }) {
  const [showClimate, setShowClimate] = useState(false);

  useEffect(() => {
    if (!isClimateHost(window.location.hostname)) return;
    setShowClimate(true);
    document.title = CLIMATE_META.title;
  }, []);

  if (showClimate) {
    return <ClimateLanding homeHref="/" />;
  }

  return <div className="marketing-home">{children}</div>;
}
