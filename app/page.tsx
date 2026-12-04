import { CourseOverview } from "@/components/CourseOverview";
import { getCourseTree } from "@/lib/course";

export default function HomePage() {
  const sections = getCourseTree();

  return (
    <article className="reading-stage">
      <h1 className="hero-title">Agent Skills i praksis</h1>
      <p className="hero-lead">
        En praktisk workshop fra bunnen av i flyttbare agentferdigheter, faste sjekkskript, Proof
        Agent, Data Forge og kodekart for eierskap. Alt bygges steg for steg i <code>lab/</code> og
        testes direkte mot øvingsprosjektet i <code>demo-app/</code>.
      </p>

      <CourseOverview sections={sections} />
    </article>
  );
}
