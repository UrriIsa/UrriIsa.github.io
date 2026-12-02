import EntryPage from "@/components/EntryPage";
import { sections } from "@/data/presentations";

export const metadata = { title: "Presentations" };

export default function Presentations() {
  return <EntryPage label="Talks" title="Selected" outline="Presentations" sections={sections} />;
}

