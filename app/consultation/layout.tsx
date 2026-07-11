import type { Metadata } from 'next';
import Header from '@/components/Header';
import './clients.css';

export const metadata: Metadata = {
  title: 'Consultation | Event Craft',
  description:
    'Start your corporate event consultation with Event Craft. From conferences to executive retreats, we design and deliver premium corporate experiences across Nigeria.',
};

export default function ConsultationLayout({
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
