import { CourseOverview } from "@/components/CourseOverview";
import { getCourseTree } from "@/lib/course";

export default function HomePage() {
  const sections = getCourseTree();

  return (
    <article className="reading-stage">
      <h1 className="hero-title">Agent Skills i praksis</h1>
      <p className="hero-lead">
        En praktisk workshop i å bygge faste rammer rundt KI med flyttbare agentferdigheter,
        sjekkskript, Proof Agent, Data Forge og kodekart for eierskap. Alt bygges steg for steg i{" "}
        <code>lab/</code> og testes direkte mot <code>demo-app/</code>.
      </p>

      <CourseOverview sections={sections} />
    </article>
  );
}
