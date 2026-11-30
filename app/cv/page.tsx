import Image from "next/image";
import {profile, sections} from "@/data/cv"
import type { EntryItem, SectionItem } from '@/data/cv';

import Link from 'next/link';

function Sidebar(){
    const { name, photo, bio, links } = profile;
    return (
        <aside className='cvCard'>
            <Image className='avatar' src={photo} alt={name} width={175} height={175} priority />

            <h2 className='cardTitle'>{name}</h2>
            <p className='cardDesc'>{bio}</p>
            <ul className='links'>
                {links.map( ({label, href, icon}) => (
                    <li key={label}>
                        <span aria-hidden="true">{icon}</span>
                        {href ? <a href={href}>{label}</a> : <span>{label}</span> }
                    </li>
                ))}
            </ul>
        </aside>
    );

}

function Entry ( {title, subtitle, date, place, bullets, badge } : EntryItem){
    return(
        <article>
            <div>
                <div>
                    <h4>{title}</h4>
                    <p>{subtitle}</p>
                </div>

                <div>
                    <div>{date}</div>
                    <div>{date}</div>
                </div>
            </div>

            <ul>
                {bullets.map((b)=> (
                    <li key={b}>{b}</li>
                ))}
            </ul>

            {badge &&
                (badge.href ? (
                    <Link href={badge.href} className="badge">
                        {badge.label}
                    </Link>
                ) : (
                    <span className="badge">{badge.label}</span>
            ))}
        </article>
    );
}

function Section ( {title, items} : SectionItem){
    return (
        <section>
            <h3>{title}</h3>
            {items.map((item) => (
                <Entry key={item.title} {...item} />
            ))}
        </section>
    );
}

export default function CV() {
    return (
        <div>
            <Sidebar />
            <main>
                <h1>CV</h1>
                {sections.map((s) => (
                    <Section key={s.title} {...s} />
                ))}
            </main>
        </div>
    )
}