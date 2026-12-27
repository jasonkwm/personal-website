type HeadingType = {
	number: string;
	heading: string;
	description?: string;
};

const SectionHeading = ({ number, heading, description }: HeadingType) => {
	return (
		<div className="mx-auto flex max-w-6xl flex-col gap-4 border-t border-ink px-5 pt-6 md:px-10">
			<p className="font-sans text-sm text-accent">{number}</p>
			<h2 className="font-display text-4xl tracking-tight md:text-6xl">{heading}</h2>
			{description && <p className="max-w-2xl text-lg text-muted md:text-xl">{description}</p>}
		</div>
	);
};

export default SectionHeading;
