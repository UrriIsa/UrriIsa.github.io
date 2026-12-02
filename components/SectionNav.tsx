"use client";

import { useEffect, useState } from 'react';

type Item = {id:string; title:string};

export default function SectionNav({items} : {items: Item[]}) {
    const [active, setActive] = useState(items[0]?.id);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a,b) => a.boundingClientRect.top - b.boundingClientRect.top);
                if(visible[0]) setActive(visible[0].target.id);
            },
            {rootMargin : "-120px 0px -60% 0px"}
        );

        items.forEach(({id}) =>{
            const el = document.getElementById(id);
            if(el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, [items]);

    return (
        <nav className='cvNav' aria-label='CV Sections'>
            <p className='cvNavLabel'>Jump to</p>
            {items.map(({id, title}, i) => (
                <a key={id}  href={`#${id}`} className={active ==id ? "active" : ""}>
                    <span>{String(i+1).padStart(2, "0")}</span>
                    {title}
                </a>
            ))}

        </nav>
    );
}