import HeroSection from './_components/HeroSection';
import ExperienceSection from './_components/ExperienceSection';
import SkillsSection from './_components/SkillsSection';
import ProjectSection from './_components/ProjectSection';
import ContactSection from './_components/ContactSection';
import AchievementSection from './_components/AchievementSection';
export default function Home() {
	return (
		<main id="main">
			<HeroSection />
			<ExperienceSection />
			<SkillsSection />
			<AchievementSection />
			<ProjectSection />
			<ContactSection />
		</main>
	);
}
