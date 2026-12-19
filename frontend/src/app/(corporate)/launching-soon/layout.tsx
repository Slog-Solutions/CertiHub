import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Launching Soon — ParkYourVehicles Smart Parking Platform',
  description:
    'ParkYourVehicles is a smart parking platform by Slog Solutions. Find, compare and book parking in seconds, list your empty space and earn, and manage every gate from one dashboard. Launching soon on web, Android and iOS.',
  keywords: [
    'ParkYourVehicles',
    'Park Your Vehicle app',
    'Smart parking app India',
    'Parking booking app',
    'Book parking online Dehradun',
    'List parking space and earn',
    'Parking management software',
    'Slog Solutions products',
  ],
  openGraph: {
    title: 'ParkYourVehicles — Smart Parking by Slog Solutions',
    description:
      'Find, compare and book parking near your destination. Owners earn from empty space. Built and operated by Slog Solutions.',
    url: 'https://slogsolutions.com/launching-soon',
  },
};

export default function LaunchingSoonLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
