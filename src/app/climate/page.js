import ClimateLanding from '@/components/climate/ClimateLanding';
import {
  CLIMATE_CANONICAL,
  CLIMATE_META,
} from '@/lib/climate';

export const metadata = {
  title: CLIMATE_META.title,
  description: CLIMATE_META.description,
  keywords: CLIMATE_META.keywords,
  robots: { index: true, follow: true },
  icons: { icon: '/images/logo.png' },
  alternates: { canonical: CLIMATE_CANONICAL },
  openGraph: {
    title: CLIMATE_META.title,
    description: CLIMATE_META.description,
    url: CLIMATE_CANONICAL,
    siteName: 'Brazos Oaks Storage',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${CLIMATE_CANONICAL}/images/main-facility.png`,
        width: 1000,
        height: 602,
        alt: 'Brazos Oaks Storage at 2932 W Elm Mott Dr, Waco, TX',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: CLIMATE_META.title,
    description: CLIMATE_META.description,
    images: [`${CLIMATE_CANONICAL}/images/main-facility.png`],
  },
};

export default function ClimatePage() {
  return <ClimateLanding homeHref="/climate/" />;
}
