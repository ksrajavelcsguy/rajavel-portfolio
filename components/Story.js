'use client';

import { useEffect, useRef, useState } from 'react';
import Perimeter from './Perimeter';

const STEPS = [
  {
    kicker: 'Checkpoint 1',
    title: 'Only verified people get in.',
    body: 'Identity-Aware Proxy checks who you are before any request crosses the region boundary.',
  },
  {
    kicker: 'Checkpoint 2',
    title: 'Every token is budgeted.',
    body: 'The LLM gateway applies rate limits and cost guardrails for each user before a model is called.',
  },
  {
    kicker: 'Checkpoint 3',
    title: 'Every call is on the record.',
    body: 'The MCP server is the single audit point, so every tool and model call is logged and traceable.',
  },
  {
    kicker: 'Checkpoint 4',
    title: 'The model never leaves the region.',
    body: 'Model serving runs in-region, including self-hosted models for confidential work.',
  },
];

export default function Story() {
  const [active, setActive] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.getAttribute('data-step')));
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );
    refs.current.forEach((el) => {
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <section id='how' className='story' aria-labelledby='story-title'>
      <div className='story-head snap'>
        <h2 id='story-title'>How a request stays inside the lines.</h2>
        <p>Four checkpoints stand between a user and the model.</p>
      </div>
      <div className='story-body'>
        <div className='story-visual'>
          <div className='story-sticky'>
            <Perimeter active={active} />
          </div>
        </div>
        <ol className='story-steps'>
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              ref={(el) => {
                refs.current[i] = el;
              }}
              data-step={i}
              className={'story-step' + (active === i ? ' on' : '')}
            >
              <p className='step-num'>{s.kicker}</p>
              <h3>{s.title}</h3>
              <p className='step-body'>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
