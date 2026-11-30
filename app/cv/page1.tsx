import Image from "next/image";
import { profile, sections } from "@/data/cv";
import type { EntryItem, SectionItem } from "@/data/cv";
import styles from "../style.css";

function Sidebar() {
  const { name, photo, bio, links } = profile;
  return (
    <aside className="card">
      <Image className="avatar" src={photo} alt={name} width={175} height={175} priority />
      <h2 className="name">{name}</h2>
      <p className="bio">{bio}</p>
      <ul className="links">
        {links.map(({ label, href, icon }) => (
          <li key={label}>
            <span aria-hidden="true">{icon}</span>
            {href ? <a href={href}>{label}</a> : <span>{label}</span>}
          </li>
        ))}
      </ul>
    </aside>
  );
}

function Entry({ title, subtitle, date, place, bullets }: EntryItem) {
  return (
    <article className="entry">
      <div className="entryHead">
        <div>
          <h4>{title}</h4>
          <p className="muted">{subtitle}</p>
        </div>
        <div className="entryMeta muted">
            
          <div>{date}</div>
          <div>{place}</div>
        </div>
      </div>
      
      <ul>
        {bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
    </article>
  );
}

function Section({ title, items }: SectionItem) {
  return (
    <section className="section">
      <h3 className="sectionTitle">{title}</h3>
      {items.map((item) => (
        <Entry key={item.title} {...item} />
      ))}
    </section>
  );
}

// El nombre del componente ya no choca con nada importado
export default function CVPage() {
  return (
    <div className="layout">
      <Sidebar />
      <main className="main">
        <h1>CV</h1>
        {sections.map((s) => (
          <Section key={s.title} {...s} />
        ))}
      </main>
    </div>
  );
}


/*'use client'

import Link from 'next/link';

export default function Home() {
    return (
    <>
      {/* Mantenimiento }
        <section className="me">
            <div className="meTextCol">

                <h1 className="meName">
                    Page Under Maintenance
                </h1>

                <p className="meDesc">
                    Please return to the home page
                </p>

                <div className="meCTAs">
                    <Link className="btn btnGhost" href="/">
                        HOME PAGE
                    </Link>
                </div>

            </div>
        </section>
    </>
    )
}*/
