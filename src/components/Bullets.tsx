import type { Bullet } from "../types";

export default function Bullets({ items }: { items: Bullet[] }) {
  return (
    <ul className="bullets">
      {items.map((segments, i) => (
        <li key={i}>
          {segments.map((seg, j) => (seg.bold ? <b key={j}>{seg.text}</b> : seg.text))}
        </li>
      ))}
    </ul>
  );
}
