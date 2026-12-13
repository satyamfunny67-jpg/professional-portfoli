import { Section } from "@/components/ui/Section";
import { ProjectGrid } from "@/components/home/ProjectGrid";

export function Work() {
  return (
    <Section
      id="work"
      index="02"
      eyebrow="Selected work"
      title="Sites built to make an impact"
      lead="Fourteen live sites across six-plus industries — schools, NGOs, shops, cafés, factories and studios."
    >
      <ProjectGrid />
    </Section>
  );
}
