import type { Metadata } from 'next';
import { Fraunces, Hanken_Grotesk, IBM_Plex_Mono } from 'next/font/google';
import Navbar from './_components/Navbar';
import './globals.css';
import Footer from './_components/Footer';

const display = Fraunces({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const body = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const mono = IBM_Plex_Mono({
	subsets: ['latin'],
	weight: ['400', '500'],
	variable: '--font-mono',
	display: 'swap',
});

const title = 'Jason Koh | Backend & Full-Stack Engineer';
const description = 'Jason Koh is a backend and full-stack software engineer based in Malaysia.';

export const metadata: Metadata = {
	title,
	description,
	openGraph: {
		title,
		description,
		url: 'https://jasonkwm.vercel.app/',
		siteName: 'Jason Koh',
		type: 'website',
	},
	icons: {
		icon: '/circle-icon.png',
	},
	other: {
		'google-site-verification': 'sa_vacerm8rHGRXcJx1j7q33AxlJiNb6InD7GpKupUo',
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
			<body className="font-sans bg-paper text-ink antialiased">
				<a
					href="#main"
					className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
				>
					Skip to content
				</a>
				<Navbar />
				{children}
				<Footer />
			</body>
		</html>
	);
}
