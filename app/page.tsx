import { CourseOverview } from "@/components/CourseOverview";
import { getCourseTree } from "@/lib/course";

export default function HomePage() {
  const sections = getCourseTree();

  return (
    <article className="reading-stage">
      <h1 className="hero-title">Agent Skills i praksis</h1>
      <p className="hero-lead">
        En praktisk workshop fra bunnen av i flyttbare agentferdigheter, deterministiske skript,
        Proof Agent og Data Forge. Alt bygges steg for steg i lab mappen og testes direkte mot det
        medfølgende øvingsprosjektet i demo-app.
      </p>

      <CourseOverview sections={sections} />
    </article>
  );
}
