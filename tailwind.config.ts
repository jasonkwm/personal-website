import type { Config } from 'tailwindcss';

const config: Config = {
	content: [
		'./pages/**/*.{js,ts,jsx,tsx,mdx}',
		'./components/**/*.{js,ts,jsx,tsx,mdx}',
		'./app/**/*.{js,ts,jsx,tsx,mdx}',
	],
	theme: {
		extend: {
			colors: {
				paper: 'rgb(var(--paper) / <alpha-value>)',
				surface: 'rgb(var(--surface) / <alpha-value>)',
				ink: 'rgb(var(--ink) / <alpha-value>)',
				muted: 'rgb(var(--muted) / <alpha-value>)',
				rule: 'rgb(var(--rule) / <alpha-value>)',
				accent: 'rgb(var(--accent) / <alpha-value>)',
				alert: 'rgb(var(--alert) / <alpha-value>)',
			},
			backgroundImage: {
				band: 'var(--band)',
				'navy-band': 'linear-gradient(45deg, #181d34 0%, #40537e 74%)',
			},
			fontFamily: {
				display: ['var(--font-display)', 'Georgia', 'serif'],
				sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
			},
		},
	},
	plugins: [],
};
export default config;
