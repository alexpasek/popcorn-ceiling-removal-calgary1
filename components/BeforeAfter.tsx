'use client';
import { useState } from 'react';
export default function BeforeAfter() {
  const [position, setPosition] = useState(50);
  return <section className="container-x py-12"><h2 className="text-3xl font-bold">From textured to smooth</h2><p className="mt-3 text-muted">Compare the finish examples. Move the slider to reveal each surface.</p><div className="relative mt-6 overflow-hidden rounded-2xl border aspect-[16/9] max-w-4xl">
    <img src="/images/before-after/after.jpg" alt="Smooth ceiling finish example" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
    <img src="/images/before-after/before.jpg" alt="Textured ceiling before refinishing" className="absolute inset-0 w-full h-full object-cover" style={{ clipPath: `inset(0 ${100-position}% 0 0)` }} loading="lazy" />
    <div className="absolute inset-y-0 border-l-4 border-white" style={{ left: `${position}%` }} />
    <span className="absolute top-3 left-3 bg-white rounded px-3 py-1 text-sm">Before</span><span className="absolute top-3 right-3 bg-white rounded px-3 py-1 text-sm">After</span>
  </div><label className="block mt-4 max-w-4xl">Compare before and after<input type="range" min="0" max="100" value={position} onChange={event => setPosition(Number(event.target.value))} className="block w-full mt-2 accent-red-600" /></label></section>;
}
