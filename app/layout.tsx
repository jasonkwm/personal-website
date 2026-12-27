import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navbar from './_components/Navbar';
import './globals.css';
import Footer from './_components/Footer';

const inter = Inter({ subsets: ['latin'] });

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
		<html lang="en">
			<body className={inter.className}>
				<Navbar />
				{children}
				<Footer />
			</body>
		</html>
	);
}
