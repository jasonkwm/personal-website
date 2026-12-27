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
				paper: '#F5F1EA',
				surface: '#FBF9F4',
				ink: '#1B1A17',
				muted: '#5E5A52',
				rule: '#D6CFC2',
				accent: '#1F4D3A',
				alert: '#9B2C1F',
			},
			fontFamily: {
				display: ['var(--font-display)', 'Georgia', 'serif'],
				sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
				mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
			},
		},
	},
	plugins: [],
};
export default config;
