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
		points: [
			'Backend feature development for a Discord trading bot for buying and promoting meme coins through Discord interactions',
		],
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
		<section id="experience" className="py-20">
			<SectionHeading
				heading="EXPERIENCE"
				divider={true}
				description="Backend and full-stack work on enterprise systems in Malaysia, plus earlier client projects."
			/>
			<ol className="w-11/12 lg:w-8/12 mx-auto flex flex-col">
				{experience.map((item) => (
					<li
						key={`${item.role}-${item.period}`}
						className="relative pl-8 md:pl-10 pb-12 last:pb-0 border-l-2 border-gray-300"
					>
						<span className="absolute -left-[5px] top-7 w-3 h-3 rounded-full bg-black" />
						<div className="flex flex-col gap-3 p-6 md:p-8 bg-white rounded-lg shadow-lg">
							<div className="flex flex-wrap items-center gap-3">
								<h3 className="font-bold text-xl md:text-2xl">{item.role}</h3>
								{item.discontinued && (
									<span className="text-xs font-semibold tracking-wider uppercase px-3 py-1 rounded-full bg-gray-200">
										Discontinued
									</span>
								)}
							</div>
							<p className="text-[#666]">
								{item.organisation} · {item.period}
							</p>
							<ul className="list-disc list-inside mt-2 flex flex-col gap-2 text-[#666] lg:text-lg">
								{item.points.map((point) => (
									<li key={point}>{point}</li>
								))}
							</ul>
							{item.stack && (
								<div className="flex flex-wrap gap-2 mt-2">
									{item.stack.map((tech) => (
										<span key={tech} className="text-sm px-3 py-1 rounded-full border border-black">
											{tech}
										</span>
									))}
								</div>
							)}
						</div>
					</li>
				))}
			</ol>
		</section>
	);
};

export default ExperienceSection;
