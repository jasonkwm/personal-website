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
		<section id="skills" className="bg-[#fafafa] py-20">
			<SectionHeading
				heading="SKILLS"
				divider={true}
				description="Languages, frameworks, and tools I use in production and client work."
			/>
			<section className="w-11/12 lg:w-10/12 mx-auto grid gap-8 md:grid-cols-2">
				{skillGroups.map((group) => (
					<article key={group.title} className="flex flex-col gap-5 p-8 bg-white rounded-lg shadow-lg">
						<h3 className="font-bold text-xl">{group.title}</h3>
						<div className="flex flex-wrap gap-2">
							{group.skills.map((skill) => (
								<span key={skill} className="text-sm px-3 py-1 rounded-full bg-gray-200">
									{skill}
								</span>
							))}
						</div>
					</article>
				))}
				<article className="md:col-span-2 flex flex-col gap-5 p-8 bg-white rounded-lg shadow-lg">
					<h3 className="font-semibold text-lg text-[#666]">Also built</h3>
					<div className="flex flex-wrap gap-2">
						{alsoBuilt.map((skill) => (
							<span key={skill} className="text-sm px-3 py-1 rounded-full border border-gray-300 text-[#666]">
								{skill}
							</span>
						))}
					</div>
				</article>
			</section>
		</section>
	);
};

export default SkillsSection;
