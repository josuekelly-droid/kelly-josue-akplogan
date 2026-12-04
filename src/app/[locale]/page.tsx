
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { GitHubActivity } from "@/components/sections/github-activity";
import { Projects } from "@/components/sections/projects";
import { Stack } from "@/components/sections/stack";
import { Journal } from "@/components/sections/journal";
import { FAQ } from "@/components/sections/faq";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <About />
        <GitHubActivity />
        <Projects />
        <Stack />
        <Journal />
        <FAQ />
      </main>

      <Footer />
    </>
  );
}
