import SectionHeading from './SectionHeading';

type ExperienceItem = {
	role: string;
	organisation: string;
	period: string;
	points: string[];
	stack?: string[];
	discontinued?: boolean;
};

const experience: ExperienceItem[] = [
	{
		role: 'Software Engineer I',
		organisation: 'Enterprise data and analytics company, Malaysia',
		period: 'Apr 2025 – Present',
		points: [
			'Backend development on Spring Boot Java applications, with unit and Cucumber component tests',
			'Microservice architecture, with most services deployed to Kubernetes on AWS',
			'CI/CD on Jenkins',
			'Full-stack feature work on an access management dashboard',
		],
	},
	{
		role: 'Full Stack Engineer',
		organisation: 'Freelance, Web3 client',
		period: 'Apr 2024 – Dec 2025',
		discontinued: true,
		points: ['Backend feature development for a Discord bot serving a Web3 client'],
		stack: ['TypeScript', 'Node.js', 'Express', 'Prisma with PostgreSQL', 'node-cron', 'winston'],
	},
	{
		role: 'Software Engineer (contract)',
		organisation: 'Enterprise data and analytics company, Malaysia',
		period: 'Feb 2024 – Apr 2025',
		points: ['Kafka producer and consumer work'],
	},
	{
		role: 'Frontend Developer',
		organisation: 'Freelance, Web3 client',
		period: 'Mar 2023 – Apr 2024',
		discontinued: true,
		points: [
			"Frontend for a DeFi lending dashboard built on Aave's open-source interface (BSD-3-Clause, credits Aave and the Blast community).",
		],
		stack: ['React', 'TypeScript', 'Zustand'],
	},
];

const ExperienceSection = () => {
	return (
		<section id="experience" className="py-20 md:py-28">
			<SectionHeading
				number="01"
				heading="Experience"
				description="Backend and full-stack work on enterprise systems in Malaysia, plus earlier client projects."
			/>
			<ol className="mx-auto flex max-w-6xl flex-col px-5 md:px-10">
				{experience.map((item) => (
					<li
						key={`${item.role}-${item.period}`}
						className="grid gap-4 border-t border-rule py-10 md:grid-cols-[14rem_1fr] md:gap-12 last:border-b"
					>
						<div className="flex flex-col gap-3">
							<p className="flex items-center gap-3 font-sans text-sm text-muted">
								<span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
								{item.period}
							</p>
							{item.discontinued && (
								<span className="self-start rounded-full border border-rule px-3 py-0.5 font-sans text-xs uppercase tracking-wider text-muted">
									Discontinued
								</span>
							)}
						</div>
						<div className="flex flex-col gap-5">
							<div className="flex flex-col gap-1">
								<h3 className="font-display text-2xl md:text-3xl">{item.role}</h3>
								<p className="text-muted">{item.organisation}</p>
							</div>
							<ul className="flex flex-col gap-2 pl-5 text-ink/85 list-disc marker:text-accent md:text-lg">
								{item.points.map((point) => (
									<li key={point}>{point}</li>
								))}
							</ul>
							{item.stack && (
								<ul className="flex flex-wrap gap-2 font-sans text-xs text-muted">
									{item.stack.map((tech) => (
										<li key={tech} className="rounded-full border border-rule px-3 py-1">
											{tech}
										</li>
									))}
								</ul>
							)}
						</div>
					</li>
				))}
			</ol>
		</section>
	);
};

export default ExperienceSection;
