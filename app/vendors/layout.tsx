import type { Metadata } from 'next';
import Header from '@/components/Header';
import './vendors.css';

export const metadata: Metadata = {
  title: 'Vendor Portal | Event Craft',
  description:
    'Join Event Craft\'s elite vendor network. We partner with Nigeria\'s top corporate event service providers — catering, decoration, multimedia, and more.',
};

export default function VendorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col min-h-screen bg-white font-sans">
      <Header />
      <div className="flex-1">
        {children}
      </div>
    </div>
  );
}
