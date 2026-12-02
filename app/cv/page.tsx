import EntryPage from "@/components/EntryPage";
import {sections as cvSect} from "@/data/cv";
import {sections as teachSect} from "@/data/teaching";
import {sections as presSect} from "@/data/presentations";
import {sections as awSect} from "@/data/awards";


export const metadaa = {title : CV}


export default function CV() {

    return <EntryPage label="Resume" title="Curriculum" outline="Vitae" sections={[...cvSect, ...presSect,...teachSect, ...awSect]} />
}