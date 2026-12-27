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
		<section id="projects" className="bg-[#fafafa] py-20">
			<SectionHeading
				heading="OTHER PROJECTS"
				divider={true}
				description="Projects from my time at 42 Kuala Lumpur."
			/>
			<section className="w-11/12 lg:w-10/12 mx-auto grid gap-8 md:grid-cols-2">
				{projects.map((project) => (
					<article key={project.title} className="flex flex-col gap-4 p-6 bg-white rounded-lg shadow-lg">
						<Image
							src={project.image}
							width={684}
							height={384}
							alt={`An example image of ${project.title}`}
							className="w-full h-44 object-contain rounded-lg bg-gray-100"
						/>
						<h3 className="font-bold text-xl">{project.title}</h3>
						<p className="text-[#666]">{project.description}</p>
						<a
							className="mt-auto self-start text-sm px-5 py-3 text-white bg-black rounded-xl hover:scaleHover scaleHoverT"
							href={project.link}
							target="_blank"
							rel="noreferrer"
						>
							View on GitHub
						</a>
					</article>
				))}
			</section>
		</section>
	);
};

export default ProjectSection;
