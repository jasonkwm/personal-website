'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import ThemeToggle from './ThemeToggle';

const navLinks = [
	{ id: 'experience', label: 'Experience' },
	{ id: 'skills', label: 'Skills' },
	{ id: 'achievements', label: 'Achievements' },
	{ id: 'projects', label: 'Projects' },
	{ id: 'contact', label: 'Contact' },
];

const Navbar = () => {
	const [menuOpen, setMenuOpen] = useState(false);
	const [activeId, setActiveId] = useState<string | null>(null);
	const menuButtonRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		const sections = navLinks
			.map((link) => document.getElementById(link.id))
			.filter((section): section is HTMLElement => section !== null);
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) setActiveId(entry.target.id);
				});
			},
			{ rootMargin: '-40% 0px -55% 0px' },
		);
		sections.forEach((section) => observer.observe(section));
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		if (!menuOpen) return;
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key !== 'Escape') return;
			setMenuOpen(false);
			menuButtonRef.current?.focus();
		};
		document.addEventListener('keydown', handleKeyDown);
		return () => document.removeEventListener('keydown', handleKeyDown);
	}, [menuOpen]);

	const handleToggleMenu = () => setMenuOpen((prevOpen) => !prevOpen);
	const handleCloseMenu = () => setMenuOpen(false);

	const linkClass = (id: string) =>
		`py-1 underline underline-offset-8 decoration-2 transition-colors duration-200 hover:text-accent ${
			activeId === id
				? 'text-accent decoration-accent'
				: 'text-ink decoration-transparent hover:decoration-accent'
		}`;

	return (
		<header className="sticky top-0 z-20 border-b border-rule bg-paper">
			<div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-10">
				<a href="#home" className="flex items-center gap-3">
					<Image
						src="/square-img.jpg"
						width={40}
						height={40}
						alt=""
						className="h-10 w-10 rounded-full object-cover"
					/>
					<span className="font-display text-xl">Jason Koh</span>
				</a>
				<div className="flex items-center gap-6 md:gap-8">
					<nav aria-label="Main" className="hidden md:block">
						<ul className="flex items-center gap-8 text-sm font-medium">
							{navLinks.map((link) => (
								<li key={link.id}>
									<a
										href={`#${link.id}`}
										aria-current={activeId === link.id ? 'true' : undefined}
										className={linkClass(link.id)}
									>
										{link.label}
									</a>
								</li>
							))}
						</ul>
					</nav>
					<ThemeToggle />
					<button
						ref={menuButtonRef}
						type="button"
						onClick={handleToggleMenu}
						aria-expanded={menuOpen}
						aria-controls="mobile-menu"
						aria-label={menuOpen ? 'Close menu' : 'Open menu'}
						className="md:hidden flex h-11 w-11 flex-col items-center justify-center gap-[6px]"
					>
						<span
							className={`block h-px w-6 bg-ink transition-transform duration-200 ${
								menuOpen ? 'translate-y-[7px] rotate-45' : ''
							}`}
						/>
						<span
							className={`block h-px w-6 bg-ink transition-opacity duration-200 ${
								menuOpen ? 'opacity-0' : ''
							}`}
						/>
						<span
							className={`block h-px w-6 bg-ink transition-transform duration-200 ${
								menuOpen ? '-translate-y-[7px] -rotate-45' : ''
							}`}
						/>
					</button>
				</div>
			</div>
			<nav
				id="mobile-menu"
				aria-label="Mobile"
				hidden={!menuOpen}
				className="md:hidden border-t border-rule"
			>
				<ul className="flex flex-col">
					{navLinks.map((link) => (
						<li key={link.id} className="border-b border-rule last:border-b-0">
							<a
								href={`#${link.id}`}
								onClick={handleCloseMenu}
								className="block px-5 py-4 font-medium"
							>
								{link.label}
							</a>
						</li>
					))}
				</ul>
			</nav>
		</header>
	);
};

export default Navbar;
