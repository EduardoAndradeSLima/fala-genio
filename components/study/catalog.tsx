'use client';

import Link from 'next/link';
import { useState, useSyncExternalStore } from 'react';
import { ArrowUpRight, MessageCircle, Target } from 'lucide-react';
import { tutors } from '@/data/scientists';
import { area, availableTutors, topicTutors } from '@/data/study-topics';
import { activeHistorySlugs, subscribeToHistories } from '@/lib/study-history';
import { Avatar } from './avatar';

const filters = ['Todas', ...new Set(tutors.map(area))];
const empty = () => '';

export function Catalog() {
  const [selected, setSelected] = useState('Todas');
  const slugs = useSyncExternalStore(subscribeToHistories, activeHistorySlugs, empty).split(',');
  const recent = availableTutors.filter(tutor => slugs.includes(tutor.slug));
  const people = tutors.filter(tutor => selected === 'Todas' || area(tutor) === selected);

  return (
    <div className="people">
      <h1 className="sr-only">Conversar com figuras históricas</h1>
      <fieldset className="study-filters" aria-label="Área de estudo">
        {filters.map(filter => (
          <button key={filter} aria-pressed={selected === filter} onClick={() => setSelected(filter)}>{filter}</button>
        ))}
      </fieldset>
      <div className="people-row">
        {people.map(person => (
          <Link className="person" key={person.slug} href={'/chat/' + person.slug}>
            <Avatar tutor={person} cover />
            <strong>{person.name}</strong>
            <small>{person.subject}</small>
            <p>{person.tagline}</p>
            <span><MessageCircle size={15}/> Conversar</span>
          </Link>
        ))}
      </div>
      <h2>Experimente perguntar</h2>
      <div className="people-row">
        {people.map(person => (
          <section key={person.slug} className="ideas">
            <Link href={'/chat/' + person.slug}><Avatar tutor={person} small />{person.name}</Link>
            {person.quickPrompts.map((question, index) => (
              <Link key={question} href={'/chat/' + person.slug + '?inicio=' + index}>
                {question}{index === 2 ? <Target size={16}/> : <ArrowUpRight size={16}/>}
              </Link>
            ))}
          </section>
        ))}
      </div>
      {recent.length > 0 && <>
        <h2>Continuar conversa</h2>
        <div className="people-links">{recent.map(tutor =>
          <Link key={tutor.slug} href={'/chat/' + tutor.slug}><Avatar tutor={tutor} small />{tutor.name}</Link>
        )}</div>
      </>}
      <h2>Tutores por matéria</h2>
      <div className="people-links">{topicTutors.map(tutor =>
        <Link key={tutor.slug} href={'/chat/' + tutor.slug}>{tutor.name}<ArrowUpRight size={16}/></Link>
      )}</div>
      <p className="simulation-note">As conversas com figuras históricas são simulações educativas com IA.</p>
    </div>
  );
}
