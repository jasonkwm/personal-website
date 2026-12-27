'use client';

import { useState, type FormEvent } from 'react';
import SectionHeading from './SectionHeading';

type FormStatus = 'idle' | 'sending' | 'sent' | 'error';

const FORM_ENDPOINT =
	'https://script.google.com/macros/s/AKfycbyEQZ4FyZTuuEfP0fXoMq3_cG-KASxStKV9HBgMv6-_NrtsX7Q4WbH_0NZcMmuovqHCQw/exec';

const contactLinks = [
	{ label: 'jakohwork@gmail.com', href: 'mailto:jakohwork@gmail.com' },
	{ label: 'Telegram', href: 'https://t.me/jakohh' },
	{ label: 'GitHub', href: 'https://github.com/jasonkwm' },
	{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/jasonkwm/' },
];

const labelClass = 'font-sans text-xs uppercase tracking-widest text-muted';
const inputClass =
	'w-full border-b border-ink/40 bg-transparent py-3 text-base placeholder:text-muted focus:border-b-2 focus:border-accent focus:outline-none md:text-lg';

const ContactSection = () => {
	const [status, setStatus] = useState<FormStatus>('idle');

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const form = event.currentTarget;
		setStatus('sending');
		try {
			await fetch(FORM_ENDPOINT, {
				method: 'POST',
				mode: 'no-cors',
				body: new FormData(form),
			});
			form.reset();
			setStatus('sent');
		} catch {
			setStatus('error');
		}
	};

	const statusMessage =
		status === 'sent'
			? { text: 'Thanks, your message is on its way.', className: 'text-accent' }
			: status === 'error'
				? {
						text: "Something went wrong and your message wasn't sent. Please try again or email me directly.",
						className: 'text-alert',
					}
				: null;

	return (
		<section id="contact" className="py-20 md:py-28">
			<SectionHeading
				number="05"
				heading="Contact"
				description="Open to new backend and full-stack roles. Send a note and I'll get back to you soon."
			/>
			<div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 md:px-10">
				<ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium">
					{contactLinks.map((link) => (
						<li key={link.label}>
							<a
								href={link.href}
								target={link.href.startsWith('mailto:') ? undefined : '_blank'}
								rel={link.href.startsWith('mailto:') ? undefined : 'noreferrer'}
								className="underline underline-offset-4 decoration-1 hover:decoration-2"
							>
								{link.label}
							</a>
						</li>
					))}
				</ul>
				<form
					onSubmit={handleSubmit}
					action={FORM_ENDPOINT}
					method="post"
					className="flex max-w-2xl flex-col gap-10"
				>
					<div className="flex flex-col gap-2">
						<label htmlFor="name" className={labelClass}>
							Name
						</label>
						<input
							id="name"
							name="name"
							type="text"
							required
							autoComplete="name"
							placeholder="Your name"
							className={inputClass}
						/>
					</div>
					<div className="flex flex-col gap-2">
						<label htmlFor="email" className={labelClass}>
							Email
						</label>
						<input
							id="email"
							name="email"
							type="email"
							required
							autoComplete="email"
							placeholder="you@example.com"
							className={inputClass}
						/>
					</div>
					<div className="flex flex-col gap-2">
						<label htmlFor="message" className={labelClass}>
							Message
						</label>
						<textarea
							id="message"
							name="message"
							required
							rows={6}
							placeholder="What would you like to talk about?"
							className={`${inputClass} resize-y`}
						/>
					</div>
					<div className="flex flex-wrap items-center gap-6">
						<button
							type="submit"
							disabled={status === 'sending'}
							className="inline-flex min-h-12 items-center bg-accent px-8 text-sm font-medium tracking-wide text-paper transition-colors duration-200 hover:bg-ink disabled:opacity-60"
						>
							{status === 'sending' ? 'Sending…' : 'Send message'}
						</button>
						<p
							role="status"
							aria-live="polite"
							className={`text-sm ${statusMessage?.className ?? ''}`}
						>
							{statusMessage?.text}
						</p>
					</div>
				</form>
			</div>
		</section>
	);
};

export default ContactSection;
