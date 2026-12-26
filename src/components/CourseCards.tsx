import Link from "next/link";
import type { Course } from "@/lib/api";

export function CourseCards({ list }: { list: Course[] }) {
  return (
    <div className="cards">
      {list.map((c) => (
        <Link className="card" key={c.slug} href={`/courses/${c.slug}`}>
          <b>{c.price === 0 ? "Free" : `৳${c.price}`}</b>
          <h3>{c.title}</h3>
          <p>{c.about}</p>
          <span>{c.teacher}</span>
        </Link>
      ))}
    </div>
  );
}
