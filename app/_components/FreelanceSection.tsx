import SectionHeading from './SectionHeading';

const projects = [
	{
		role: 'Frontend Developer',
		period: 'Mar 2023 – Apr 2024',
		client: 'Web3 company',
		description:
			"Frontend for a DeFi lending dashboard built on Aave's open-source interface (BSD-3-Clause, credits Aave and the Blast community).",
		stack: ['React', 'TypeScript', 'Zustand'],
	},
	{
		role: 'Full Stack Engineer',
		period: 'Apr 2024 – Dec 2025',
		client: 'Web3 company',
		description:
			'Backend feature development for a Discord trading bot for buying and promoting meme coins through Discord interactions.',
		stack: ['TypeScript', 'Node.js', 'Express', 'Prisma with PostgreSQL', 'node-cron', 'winston'],
	},
];

const FreelanceSection = () => {
	return (
		<section id="freelance" className="bg-[#fafafa] py-20">
			<SectionHeading
				heading="FREELANCE & CLIENT WORK"
				divider={true}
				description="Past client projects. Both are discontinued."
			/>
			<section className="w-11/12 lg:w-10/12 mx-auto grid gap-8 md:grid-cols-2">
				{projects.map((project) => (
					<article
						key={project.role}
						className="flex flex-col gap-4 p-8 bg-white rounded-lg shadow-lg"
					>
						<span className="self-start text-xs font-semibold tracking-wider uppercase px-3 py-1 rounded-full bg-gray-200">
							Discontinued
						</span>
						<h3 className="font-bold text-2xl">{project.role}</h3>
						<p className="text-[#666]">
							{project.period} · {project.client}
						</p>
						<p className="text-[#666] lg:text-lg">{project.description}</p>
						<div className="flex flex-wrap gap-2 mt-auto">
							{project.stack.map((tech) => (
								<span
									key={tech}
									className="text-sm px-3 py-1 rounded-full border border-black"
								>
									{tech}
								</span>
							))}
						</div>
					</article>
				))}
			</section>
		</section>
	);
};

export default FreelanceSection;
