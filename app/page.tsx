import Hero3D from "@/components/Hero3D";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import CaseStudies from "@/components/CaseStudies";

export default function Home() {
  return (
    <main className="bg-[#121212] min-h-screen">
      <Hero3D />
      <Experience />
      <CaseStudies />
      <Education />
      <footer className="py-12 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Naman Sharma.
      </footer>
    </main>
  );
}
