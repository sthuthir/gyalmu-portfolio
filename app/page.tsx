import { About } from "@/components/About";
import { CdCarousel } from "@/components/CdCarousel";
import { Hero } from "@/components/Hero";
import { getContent, publishedProjects } from "@/lib/content";

export default async function Home() {
  const content = await getContent();
  const projects = publishedProjects(content).map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    discLabel: p.discLabel,
    discColor: p.discColor,
    discTextColor: p.discTextColor,
    discArt: p.discArt,
    category: p.category,
    year: p.year,
  }));
  const { settings } = content;

  return (
    <main>
      <Hero settings={settings} />
      <section className="section work" id="work">
        <CdCarousel projects={projects} />
      </section>
      <About settings={settings} />
      <footer className="site-footer">
        <a href={`mailto:${settings.email}`}>say hello → {settings.email}</a>
        <span>© {new Date().getFullYear()} gyalmu sherpa</span>
      </footer>
    </main>
  );
}
