import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import Navbar from './_components/Navbar';
import './globals.css';
import Footer from './_components/Footer';

const display = Playfair_Display({
	subsets: ['latin'],
	variable: '--font-display',
	display: 'swap',
});
const body = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });

const title = 'Jason Koh | Backend & Full-Stack Engineer';
const description = 'Jason Koh is a backend and full-stack software engineer based in Malaysia.';

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})();`;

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
		<html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable}`}>
			<head>
				<script dangerouslySetInnerHTML={{ __html: themeScript }} />
			</head>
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
