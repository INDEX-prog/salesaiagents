import type { Metadata } from 'next';
import { Sora, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'SalesAIagents | AI Agents for B2B Sales Teams',
  description: 'Empowering B2B sales with specialized AI agents. Automate follow-ups, prep meetings, and close deals faster with AI built for sales teams using HubSpot or Salesforce.',
  keywords: ['AI sales agents', 'B2B sales automation', 'HubSpot AI', 'Salesforce AI', 'sales automation', 'AI SDR'],
  openGraph: {
    title: 'SalesAIagents | AI Agents for B2B Sales Teams',
    description: 'Empowering B2B sales with specialized AI agents.',
    type: 'website',
    locale: 'fr_FR',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${sora.variable} ${jakarta.variable}`}>
      <body className="bg-background text-foreground font-body">
        {children}
      </body>
    </html>
  );
}
