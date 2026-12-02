import Image from "next/image";
import {profile} from "@/data/cv"
import type { EntryItem, SectionItem } from '@/data/cv';
import SectionNav from "@/components/SectionNav"

const slugify = (s:string) =>
    s.normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

type NavItem = {id : string, title: string} ;

function Sidebar({navItems} : {navItems : NavItem[]}){
    {/*const {name, photo, bio, links } = profile ;*/}
    return(
        <aside className='cvSide'>
            {/*
            <div className='cvCard'>
                <Image className='avatar' src={photo} alt={name} width={140} height={140} priority />

                <h2 className='cardTitle'>{name}</h2>

                <p className='cardDesc'>{bio}</p>

                <ul className='links'>
                    {links.map(({label, href, icon}) => (
                        <li key={label}>
                            <span aria-hidden="true" >{icon}</span>
                            {href ? <a href={href}>{label}</a> : <span>{label}</span> }
                        </li>
                    ))}
                </ul>
            </div> */}
            <SectionNav items={navItems} />
        </aside>
    );
}


function Entry({title, subtitle, date, place, bullets=[], badge} : EntryItem){
    return(
        <article className='cvEntry'>
            <header className='cvEntryHead'>
                <div>
                    <h4 className='cvEntryTitle'>{title}</h4>
                    <p className='cvEntrySub'>{subtitle}</p>
                </div>

                <div className='cvEntryMeta'>
                    <span className='cvDate'>{date}</span>
                    {place && <span>{place}</span>}
                </div>
            </header>

            {bullets.length > 0 && (
                <ul className='cvBullets'>
                    {bullets.map((b) => (
                        <li key={b}>{b}</li>
                    ))}
                </ul>
            )}

            {badge &&
                (badge.href ? (
                    <a className='cvBadge' href={badge.href} target='_blank' rel='noopener noreferrer'>{badge.label}
                    </a>
                ) : (
                    <span className='cvBadge'>{badge.label}</span>
            ))}
        </article>
    );
}

function Section ( {title, items, index} : SectionItem & {index : number}){
    return (
        <section id={slugify(title)} className='cvSection'>
            <h3 className='cvSectionHead'>
                <span className='cvNum'>{String(index+1).padStart(2, "0")}</span>
                {title}
            </h3>
            {items.map((item) => (
                <Entry key={item.title + item.date} {...item} />
            ))}
        </section>
    );
}

type Props = {
    label:string;
    title:string;
    outline:String;
    sections:SectionItem[];
};

export default function EntryPage({label, title, outline, sections}:Props) {

    const navItems = sections.map((s) => ({id : slugify(s.title), title:s.title}));

    return (
        
        <div className='cvPage'>
            <Sidebar navItems={navItems}/>
            <main>
                <p className='sectionLabel'>{label}</p>
                <h1 className='sectionTitle'>
                    {title} <span className='outline'>{outline}</span>
                </h1>
                {sections.map((s,i) => (
                    <Section key={s.title} index={i}{...s} />
                ))}
            </main>
        </div>
    )
}