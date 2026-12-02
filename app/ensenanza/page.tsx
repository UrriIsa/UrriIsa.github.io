import EntryPage from "@/components/EntryPage";
import { sections } from "@/data/teaching";

export const metadata = { title: "Teaching & Mentorship" };

export default function Teaching() {
  return <EntryPage label="Education" title="Teaching &" outline="Outreach" sections={sections} />;
}

