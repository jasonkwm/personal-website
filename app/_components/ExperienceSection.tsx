import SectionHeading from './SectionHeading';

const roles = [
	{ title: 'Software Engineer I', period: 'Apr 2025 – Present' },
	{ title: 'Software Engineer (contract)', period: 'Feb 2024 – Apr 2025' },
];

const highlights = [
	'Backend development on Spring Boot Java applications, with unit and Cucumber component tests',
	'Microservice architecture, with most services deployed to Kubernetes on AWS',
	'CI/CD on Jenkins',
	'Full-stack feature work on an access management dashboard',
	'Kafka producer and consumer work',
];

const ExperienceSection = () => {
	return (
		<section id="experience" className="py-20">
			<SectionHeading
				heading="EXPERIENCE"
				divider={true}
				description="Backend and full-stack work on enterprise systems in Malaysia."
			/>
			<article className="w-11/12 lg:w-8/12 mx-auto p-6 md:p-10 bg-white rounded-lg shadow-lg">
				<h3 className="font-bold text-2xl">Software Engineer</h3>
				<p className="text-[#666] lg:text-lg mt-2">
					An enterprise data and analytics company in Malaysia
				</p>
				<div className="flex flex-col gap-1 mt-6 font-semibold text-sm md:text-base">
					{roles.map((role) => (
						<p key={role.title}>
							{role.title} · {role.period}
						</p>
					))}
				</div>
				<ul className="list-disc list-inside mt-6 flex flex-col gap-3 text-[#666] lg:text-lg">
					{highlights.map((highlight) => (
						<li key={highlight}>{highlight}</li>
					))}
				</ul>
			</article>
		</section>
	);
};

export default ExperienceSection;
