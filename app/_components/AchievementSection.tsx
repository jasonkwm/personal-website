import SectionHeading from './SectionHeading';
import Image from 'next/image';

type RewardImageType = {
	path: string;
	title: string;
};

type FeaturedItemType = {
	id: number;
	heading: string;
	description: string;
	pageLink: string;
	projectLink: string;
	image: {
		path: string;
		alt: string;
	};
	rewards: RewardImageType[];
};

type CompactItemType = {
	id: number;
	heading: string;
	summary: string;
	pageLink: string;
	projectLink: string;
};

const featured: FeaturedItemType[] = [
	{
		id: 0xa5,
		heading: 'ETHGlobal Bangkok',
		description:
			'Built a web app that helps farmers get funded and help investors gain confidence in funding the farmers all within 36 hours and a good dose of food poisoning.',
		pageLink: 'https://ethglobal.com/showcase/crop-cash-hu32s',
		projectLink: 'https://github.com/jasonkwm/crop-cash',
		image: {
			path: '/achievements/ethglobal-bangkok/bananabaht-team.jpg',
			alt: 'Team BananaBaht, Consist of me, howzheng, bunyod and brian in cool glasses.',
		},
		rewards: [
			{ path: '/rewards/gold-medal-freepik.png', title: 'Grand Prize for Web3Auth Bounty' },
			{ path: '/rewards/star-flaticon.png', title: '4th Place for Flow Foundation Bounty' },
			{ path: '/rewards/money-rain-flaticon.png', title: 'Team prize: $2,500 USD' },
		],
	},
	{
		id: 0xa1,
		heading: 'Ethereum Kuala Lumpur 2023',
		description:
			'Our winning entry was a fully functional dApp that showcased the incredible Zero Knowledge capabilities of Aleo.',
		pageLink:
			'https://www.linkedin.com/posts/jasonkwm_hackathon-aleo-ethkl-activity-7120019021671927808-CZUE?utm_source=share&utm_medium=member_desktop',
		projectLink: 'https://github.com/jasonkwm/leo-zakkarat',
		image: {
			path: '/achievements/ethkl23-hackathon/pitching.jpg',
			alt: 'bunyod, jason, how zheng, and alvin pitching about our zakkarat project to the aleo team',
		},
		rewards: [
			{ path: '/rewards/gold-medal-freepik.png', title: '1st Place in Aleo Bounty' },
			{ path: '/rewards/grant-freepik.png', title: 'Builders Grant Offering' },
			{ path: '/rewards/money-rain-flaticon.png', title: 'Team prize: $3,000 USD' },
		],
	},
	{
		id: 0xa4,
		heading: 'Bangkok Bitcoin Hackathon',
		description:
			"Build an application within 24Hours while using BOB(BuildOnBitcoin)? How about something similar to AWS Auto Scaling but for cafe's & part-time workers.",
		pageLink: 'https://x.com/encodeclub/status/1856310925969813819',
		projectLink: 'https://github.com/jasonkwm/wowhire-btc',
		image: {
			path: '/achievements/bangkok-bitcoin-hackathon/bangkok-bitcoin-team.jpeg',
			alt: 'Image of me with bunyod, brian, zer and how zheng as a team on a small coffee table hacking it out.',
		},
		rewards: [
			{ path: '/rewards/silver-medal-flaticon.png', title: '2nd Place for Build On Bitcoin Bounty' },
			{ path: '/rewards/money-rain-flaticon.png', title: 'Team prize: $3,000 USD' },
		],
	},
];

const compact: CompactItemType[] = [
	{
		id: 0xa3,
		heading: 'Ethereum Kuala Lumpur 2024',
		summary:
			'Grand Prize in The Graph bounty, plus a finish at the KL Standard Chartered Marathon.',
		pageLink:
			'https://www.linkedin.com/posts/jasonkwm_klscm-ethkl-42kl-activity-7248973321864634368-5Uma/?utm_source=share&utm_medium=member_desktop',
		projectLink: 'https://github.com/jasonkwm/ethkl-cat-soup',
	},
	{
		id: 0xa2,
		heading: '42KL GameJam 2023',
		summary: "1st place with a game built in 55 hours on the theme 'Lost', using Godot.",
		pageLink:
			'https://www.linkedin.com/posts/jasonkwm_champion-of-42kl-gamejam-2023-activity-7139911945616326656-erU-',
		projectLink: 'https://jasonkwm.itch.io/lost-knight',
	},
];

const AchievementSection = () => {
	return (
		<section id="achievements" className="py-20 md:py-28">
			<SectionHeading
				number="03"
				heading="Achievements"
				description="Hackathon wins and events. Prizes are team totals."
			/>
			<div className="mx-auto flex max-w-6xl flex-col px-5 md:px-10">
				{featured.map((item) => (
					<article
						key={item.id}
						className="grid gap-6 border-t border-rule py-10 md:grid-cols-[2fr_3fr] md:gap-12"
					>
						<div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-surface">
							<Image
								src={item.image.path}
								fill
								sizes="(min-width: 768px) 40vw, 100vw"
								alt={item.image.alt}
								className="object-cover"
							/>
						</div>
						<div className="flex flex-col gap-5">
							<h3 className="font-display text-2xl md:text-3xl">{item.heading}</h3>
							<p className="text-muted md:text-lg">{item.description}</p>
							<ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
								{item.rewards.map((reward) => (
									<li key={reward.title} className="flex items-center gap-2">
										<Image src={reward.path} width={16} height={16} alt="" />
										{reward.title}
									</li>
								))}
							</ul>
							<div className="mt-auto flex flex-wrap gap-6 text-sm font-medium text-accent">
								<a
									href={item.pageLink}
									target="_blank"
									rel="noreferrer"
									className="underline underline-offset-4 decoration-1 hover:decoration-2"
								>
									Read more
								</a>
								<a
									href={item.projectLink}
									target="_blank"
									rel="noreferrer"
									className="underline underline-offset-4 decoration-1 hover:decoration-2"
								>
									View project
								</a>
							</div>
						</div>
					</article>
				))}
				<p className="mt-12 font-mono text-xs uppercase tracking-widest text-muted">Also</p>
				<ul className="flex flex-col border-t border-rule">
					{compact.map((item) => (
						<li
							key={item.id}
							className="flex flex-col gap-3 border-b border-rule py-6 md:flex-row md:items-baseline md:justify-between md:gap-10"
						>
							<div className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-10">
								<h3 className="shrink-0 font-display text-xl md:w-72">{item.heading}</h3>
								<p className="text-muted">{item.summary}</p>
							</div>
							<div className="flex shrink-0 gap-6 text-sm font-medium text-accent">
								<a
									href={item.pageLink}
									target="_blank"
									rel="noreferrer"
									className="underline underline-offset-4 decoration-1 hover:decoration-2"
								>
									Read more
								</a>
								<a
									href={item.projectLink}
									target="_blank"
									rel="noreferrer"
									className="underline underline-offset-4 decoration-1 hover:decoration-2"
								>
									View project
								</a>
							</div>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
};

export default AchievementSection;
