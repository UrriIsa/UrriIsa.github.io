import EntryPage from "@/components/EntryPage";
import { sections } from "@/data/publications";

export const metadata = { title: "Publications" };

export default function Publications() {
  return <EntryPage label="Research" title="Selected" outline="Publications" sections={sections} />;
}

