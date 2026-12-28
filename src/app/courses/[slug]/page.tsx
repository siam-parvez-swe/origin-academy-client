"use client";
import { useParams, useRouter } from "next/navigation";
import { api, Course, useApi, useUser } from "@/lib/api";

export default function CoursePage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const { user } = useUser();
  const { data: c, error, reload } = useApi<Course>(`/courses/${slug}`);
  if (!c) return <section className="wrap">{error || "Loading…"}</section>;
  const enroll = () => (user ? api(`/courses/${slug}/enroll`, "POST").then(reload, (e) => alert(e.message)) : router.push("/login"));
  return (
    <section className="wrap">
      <h1>{c.title}</h1>
      <p>{c.about}</p>
      <p>Taught by {c.teacher}. {c.price === 0 ? "Free." : `৳${c.price}`}</p>
      {!c.enrolled && c.price === 0 && <button className="btn" onClick={enroll}>Enroll for free</button>}
      {c.enrolled && !c.lessons?.length && <p className="empty">You are enrolled. Lessons are coming soon.</p>}
      {c.lessons?.map((l) => (
        <details key={l.id}>
          <summary>{l.title}</summary>
          {l.description && <p>{l.description}</p>}
          {l.fileId && <iframe src={`https://drive.google.com/file/d/${l.fileId}/preview`} title={l.title} allowFullScreen loading="lazy" />}
          {l.pdfId && <a className="pdf" href={`https://drive.google.com/file/d/${l.pdfId}/view`} target="_blank" rel="noopener noreferrer">Open PDF notes</a>}
        </details>
      ))}
    </section>
  );
}
