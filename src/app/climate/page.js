import ClimateLanding from '@/components/climate/ClimateLanding';
import { CLIMATE_CANONICAL, CLIMATE_META } from '@/lib/climate';

export const metadata = {
  title: CLIMATE_META.title,
  description: CLIMATE_META.description,
  robots: { index: false, follow: true },
  alternates: { canonical: CLIMATE_CANONICAL },
};

/** Old preview path. The site is a one-pager at /. */
export default function ClimatePreviewPage() {
  return <ClimateLanding />;
}
