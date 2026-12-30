import { noBreak } from '@/utils/noBreak';

/* Questions with their answers in sight */
export default function FaqGrid({ items, level = 3 }) {
  const Question = `h${level}`;
  return (
    <div className="faqGrid">
      {items.map((f) => <div key={f.q}><Question>{f.q}</Question><p>{noBreak(f.a)}</p></div>)}
    </div>
  );
}
