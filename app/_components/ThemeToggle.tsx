'use client';
import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

const ThemeToggle = () => {
	const [theme, setTheme] = useState<Theme>('light');

	useEffect(() => {
		setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
	}, []);

	const handleToggleTheme = () => {
		const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';
		document.documentElement.dataset.theme = nextTheme;
		try {
			localStorage.setItem('theme', nextTheme);
		} catch {}
		setTheme(nextTheme);
	};

	const isDark = theme === 'dark';

	return (
		<button
			type="button"
			onClick={handleToggleTheme}
			aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
			className="flex h-11 w-11 items-center justify-center rounded-full border border-rule transition-colors duration-200 hover:border-accent hover:text-accent"
		>
			{isDark ? (
				<svg
					viewBox="0 0 24 24"
					width="18"
					height="18"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinecap="round"
					aria-hidden="true"
				>
					<circle cx="12" cy="12" r="4" />
					<path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
				</svg>
			) : (
				<svg
					viewBox="0 0 24 24"
					width="18"
					height="18"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.5"
					strokeLinejoin="round"
					aria-hidden="true"
				>
					<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
				</svg>
			)}
		</button>
	);
};

export default ThemeToggle;
