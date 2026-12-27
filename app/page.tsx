import HeroSection from './_components/HeroSection';
import ExperienceSection from './_components/ExperienceSection';
import FreelanceSection from './_components/FreelanceSection';
import SkillsSection from './_components/SkillsSection';
import ProjectSection from './_components/ProjectSection';
import ContactSection from './_components/ContactSection';
import AchievementSection from './_components/AchievementSection';
export default function Home() {
	return (
		<main>
			<HeroSection />
			<ExperienceSection />
			<FreelanceSection />
			<SkillsSection />
			<AchievementSection />
			<ProjectSection />
			<ContactSection />
		</main>
	);
}
