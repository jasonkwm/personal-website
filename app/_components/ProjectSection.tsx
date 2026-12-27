import Image from 'next/image';
import SectionHeading from './SectionHeading';

const projects = [
	{
		image: '/projects/42-on-campus-stats.png',
		title: '42 Campus Dashboard',
		description:
			'Built a dashboard for 42 Kuala Lumpur that shows real-time statistics on current students, helping students see where their peers are on campus.',
		link: 'https://github.com/Bunyod16/42-on_campus_stats',
	},
	{
		image: '/projects/42-status-generator.gif',
		title: '42 Status Generator',
		description:
			"Helps the Bocals (42 staff) use 42's internal API to get a fuller view of currently enrolled students. It shows which cadets may be falling behind and which projects they need help with.",
		link: 'https://github.com/jasonkwm/42-cadet-status-generator',
	},
	{
		image: '/projects/minishell.gif',
		title: 'Minishell',
		description: 'A basic Bash-style shell, written in C.',
		link: 'https://github.com/jasonkwm/minishell',
	},
	{
		image: '/projects/so_long.gif',
		title: 'So Long',
		description:
			'A 2D game written in C with the MiniLibX library, covering textures, sprites, and basic gameplay.',
		link: 'https://github.com/jasonkwm/so_long',
	},
	{
		image: '/projects/philosopher.gif',
		title: 'Philosophers',
		description: 'Covers threading and memory access between threads, using mutexes.',
		link: 'https://github.com/jasonkwm/philo42',
	},
];

const ProjectSection = () => {
	return (
		<section id="projects" className="py-20 md:py-28">
			<SectionHeading
				number="04"
				heading="Side projects"
				description="Projects from my time at 42 Kuala Lumpur."
			/>
			<div className="mx-auto grid max-w-6xl gap-16 px-5 md:grid-cols-2 md:gap-x-12 md:px-10">
				{projects.map((project) => (
					<article key={project.title} className="flex flex-col gap-5">
						<div className="relative h-56 overflow-hidden rounded-sm border border-rule bg-surface">
							<Image
								src={project.image}
								fill
								sizes="(min-width: 768px) 45vw, 100vw"
								alt={`An example image of ${project.title}`}
								className="object-contain p-4"
							/>
						</div>
						<h3 className="font-display text-2xl">{project.title}</h3>
						<p className="text-muted md:text-lg">{project.description}</p>
						<a
							className="mt-auto self-start font-medium text-accent underline underline-offset-4 decoration-1 hover:decoration-2"
							href={project.link}
							target="_blank"
							rel="noreferrer"
						>
							View on GitHub
						</a>
					</article>
				))}
			</div>
		</section>
	);
};

export default ProjectSection;
