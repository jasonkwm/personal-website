import SectionHeading from './SectionHeading';

const skillGroups = [
	{
		title: 'Backend',
		skills: [
			'Java',
			'Spring Boot',
			'Gradle',
			'Microservices',
			'Node.js',
			'NestJS',
			'Express',
			'TypeScript',
		],
	},
	{
		title: 'Messaging & data',
		skills: ['Apache Kafka', 'Event-driven architecture', 'PostgreSQL', 'Prisma ORM'],
	},
	{
		title: 'Cloud & deployment',
		skills: ['AWS', 'Kubernetes', 'Docker', 'Jenkins CI/CD'],
	},
	{
		title: 'Frontend',
		skills: ['React', 'Next.js', 'Zustand', 'Tailwind CSS', 'Material UI', 'Chakra UI', 'D3.js'],
	},
];

const alsoBuilt = [
	'Discord bot development',
	'Solidity',
	'Hardhat',
	'Ethers.js',
	'Viem',
	'Thirdweb',
	'Web3Auth',
	'XMTP',
	'Aleo',
	'Python',
	'C',
	'Shell',
	'GDScript',
];

const SkillsSection = () => {
	return (
		<section id="skills" className="py-20 md:py-28">
			<SectionHeading
				number="02"
				heading="Skills"
				description="Languages, frameworks, and tools I use in production and client work."
			/>
			<div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2 md:gap-x-20 md:px-10">
				{skillGroups.map((group) => (
					<div key={group.title} className="flex flex-col gap-5 border-t border-rule pt-6">
						<h3 className="font-mono text-xs uppercase tracking-widest text-accent">{group.title}</h3>
						<ul className="flex flex-wrap gap-x-6 gap-y-3 text-lg">
							{group.skills.map((skill) => (
								<li key={skill}>{skill}</li>
							))}
						</ul>
					</div>
				))}
				<div className="flex flex-col gap-5 border-t border-rule pt-6 md:col-span-2">
					<h3 className="font-mono text-xs uppercase tracking-widest text-muted">Also built</h3>
					<ul className="flex flex-wrap gap-x-6 gap-y-3 text-muted">
						{alsoBuilt.map((skill) => (
							<li key={skill}>{skill}</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
};

export default SkillsSection;
