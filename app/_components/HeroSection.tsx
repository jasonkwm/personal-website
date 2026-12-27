import Image from 'next/image';

const stack = ['Spring Boot', 'Kafka', 'Kubernetes', 'AWS'];

const HeroSection = () => {
	return (
		<section id="home" className="bg-band">
			<div className="mx-auto grid min-h-[78vh] max-w-6xl items-center gap-12 px-5 pt-20 pb-16 md:grid-cols-[1fr_auto] md:gap-16 md:px-10 md:pt-24">
				<div className="flex flex-col gap-12">
					<div className="flex flex-col gap-6">
						<p className="font-sans text-sm uppercase tracking-widest text-accent">
							Backend &amp; full-stack engineer, Malaysia
						</p>
						<h1 className="font-display text-6xl leading-[0.95] tracking-tight md:text-8xl">
							Jason Koh
						</h1>
						<p className="max-w-2xl text-lg leading-relaxed text-muted md:text-2xl">
							I build backend systems in Java and Node.js: Spring Boot microservices,
							Kafka event pipelines, and deployments on Kubernetes and AWS.
						</p>
					</div>
					<ul className="flex flex-wrap gap-2 font-sans text-xs text-muted">
						{stack.map((item) => (
							<li key={item} className="rounded-full border border-rule px-3 py-1">
								{item}
							</li>
						))}
					</ul>
					<div className="flex flex-wrap items-center gap-6">
						<a
							href="#experience"
							className="inline-flex min-h-12 items-center bg-accent px-7 text-sm font-medium text-paper transition-colors duration-200 hover:bg-ink"
						>
							View experience
						</a>
						<a
							href="#contact"
							className="inline-flex min-h-12 items-center text-sm font-medium underline underline-offset-4 decoration-1 hover:decoration-2"
						>
							Get in touch
						</a>
					</div>
				</div>
				<Image
					src="/square-img.jpg"
					width={512}
					height={512}
					alt="Jason Koh"
					priority
					className="order-first h-36 w-36 justify-self-center rounded-full object-cover md:order-none md:h-96 md:w-96"
				/>
			</div>
		</section>
	);
};

export default HeroSection;
