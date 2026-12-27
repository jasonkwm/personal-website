import SectionHeading from './SectionHeading';
import Image from 'next/image';

type ImageType = {
	path: string;
	width: number;
	height: number;
	alt: string;
};

type RewardImageType = {
	path: string;
	title: string;
};

type ItemType = {
	id: number;
	heading: string;
	description: string;
	pageLink: string;
	projectLink: string;
	image: ImageType;
	rewards: RewardImageType[];
};

const achievements: ItemType[] = [
	{
		id: 0xa5,
		heading: 'ETHGlobal Bangkok',
		description:
			'Built a web app that helps farmers get funded and help investors gain confidence in funding the farmers all within 36 hours and a good dose of food poisoning.',
		pageLink: 'https://ethglobal.com/showcase/crop-cash-hu32s',
		projectLink: 'https://github.com/jasonkwm/crop-cash',
		image: {
			path: '/achievements/ethglobal-bangkok/bananabaht-team.jpg',
			width: 805.2,
			height: 603.9,
			alt: 'Team BananaBaht, Consist of me, howzheng, bunyod and brian in cool glasses.',
		},
		rewards: [
			{ path: '/rewards/gold-medal-freepik.png', title: 'Grand Prize for Web3Auth Bounty' },
			{
				path: '/rewards/star-flaticon.png',
				title: '4th Place for Flow Foundation Bounty',
			},
			{ path: '/rewards/money-rain-flaticon.png', title: 'Team prize: $2,500 USD' },
			{ path: '/rewards/shipment-freepik.png', title: 'Swag/Merch Rewards' },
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
			width: 805.2,
			height: 603.9,
			alt: 'Image of me with bunyod, brian, zer and how zheng as a team on a small coffee table hacking it out.',
		},
		rewards: [
			{
				path: '/rewards/silver-medal-flaticon.png',
				title: '2nd Place for Build On Bitcoin Bounty',
			},
			{ path: '/rewards/money-rain-flaticon.png', title: 'Team prize: $3,000 USD' },
			{ path: '/rewards/shipment-freepik.png', title: 'Swag/Merch Rewards' },
		],
	},
	{
		id: 0xa3,
		heading: 'Ethereum Kuala Lumpur 2024',
		description: '42Hour Hackathon + 42KM Marathon? Sign me up!',
		pageLink:
			'https://www.linkedin.com/posts/jasonkwm_klscm-ethkl-42kl-activity-7248973321864634368-5Uma/?utm_source=share&utm_medium=member_desktop',
		projectLink: 'https://github.com/jasonkwm/ethkl-cat-soup',
		image: {
			path: '/achievements/ethkl24/medals.jpeg',
			width: 805.2,
			height: 603.9,
			alt: 'Medal of KLSCM and ETHKL24 pass',
		},
		rewards: [
			{ path: '/rewards/gold-medal-freepik.png', title: 'Grand Prize in The Graph Bounty' },
			{
				path: '/rewards/running-flaticon.png',
				title: '42.195KM - Kuala Lumpur Standard Chartered Marathon Finisher!',
			},
			{ path: '/rewards/money-rain-flaticon.png', title: 'Team prize: $800 USD' },
			{ path: '/rewards/shipment-freepik.png', title: 'Swag/Merch Rewards' },
		],
	},
	{
		id: 0xa2,
		heading: '42KL GameJam 2023',
		description:
			"Our challenge was to create a game within 55 hours, incorporating the theme of 'Lost' and utilizing the Godot Engine.",
		pageLink:
			'https://www.linkedin.com/posts/jasonkwm_champion-of-42kl-gamejam-2023-activity-7139911945616326656-erU-',
		projectLink: 'https://jasonkwm.itch.io/lost-knight',
		image: {
			path: '/achievements/42kl-gamejam/sample-trailer.gif',
			width: 600,
			height: 337,
			alt: 'a simple dialog between gold knight and granny in lost knight game',
		},
		rewards: [
			{ path: '/rewards/gold-medal-freepik.png', title: '1st Place' },
			{ path: '/rewards/shipment-freepik.png', title: 'Swag/Merch Rewards' },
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
			width: 805.2,
			height: 603.9,
			alt: 'bunyod, jason, how zheng, and alvin pitching about our zakkarat project to the aleo team',
		},
		rewards: [
			{ path: '/rewards/gold-medal-freepik.png', title: '1st Place in Aleo Bounty' },
			{ path: '/rewards/grant-freepik.png', title: 'Builders Grant Offering' },
			{ path: '/rewards/money-rain-flaticon.png', title: 'Team prize: $3,000 USD' },
			{ path: '/rewards/shipment-freepik.png', title: 'Swag/Merch Rewards' },
		],
	},
];

const AchievementSection = () => {
	return (
		<section id="achievements" className="py-20">
			<SectionHeading
				heading="ACHIEVEMENTS"
				divider={true}
				description="Hackathon wins and events. Prizes are team totals."
			/>
			<section className="flex flex-col gap-6 w-11/12 lg:w-10/12 mx-auto">
				{achievements.map((item) => (
					<AchievementItem key={item.id} {...{ item }} />
				))}
			</section>
		</section>
	);
};

type AchievementItemProps = {
	item: ItemType;
};

const AchievementItem = ({ item }: AchievementItemProps) => {
	const linkStyle =
		'text-sm lg:text-base text-center px-5 py-3 text-white bg-black rounded-xl hover:scaleHover scaleHoverT';
	return (
		<article className="flex flex-col md:flex-row gap-6 p-6 md:p-8 bg-white rounded-lg shadow-lg">
			<Image
				src={item.image.path}
				width={item.image.width}
				height={item.image.height}
				alt={item.image.alt}
				className="w-full md:w-64 h-44 shrink-0 rounded-lg object-cover"
			/>
			<div className="flex flex-col gap-4 grow">
				<h3 className="font-bold text-xl md:text-2xl">{item.heading}</h3>
				<p className="text-[#666] lg:text-lg">{item.description}</p>
				<ul className="flex flex-wrap gap-2">
					{item.rewards.map((reward) => (
						<li
							key={reward.title}
							className="flex items-center gap-2 text-sm px-3 py-1 rounded-full bg-gray-200"
						>
							<Image src={reward.path} width={20} height={20} alt="" />
							{reward.title}
						</li>
					))}
				</ul>
				<div className="flex flex-wrap gap-3 mt-auto">
					<a href={item.pageLink} className={linkStyle} target="_blank" rel="noreferrer">
						Read more
					</a>
					<a href={item.projectLink} className={linkStyle} target="_blank" rel="noreferrer">
						View project
					</a>
				</div>
			</div>
		</article>
	);
};

export default AchievementSection;
