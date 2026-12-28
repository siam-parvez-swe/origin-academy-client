"use client";
import { useState, type ReactNode } from "react";
import { api, Course, useApi } from "@/lib/api";

type Overview = { total: number; enrollments: number; courses: Course[]; students: Record<string, string>[] };
type Topic = NonNullable<Course["lessons"]>[number];
type Save = (path: string, method: string, body?: object) => Promise<boolean>;

const link = (id?: string) => (id ? `https://drive.google.com/file/d/${id}/view` : "");

function Form({ path, method, save, label, children }: { path: string; method: string; save: Save; label: string; children: ReactNode }) {
  const [busy, setBusy] = useState(false);
  return (
    <form className="row" onSubmit={async (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      setBusy(true);
      const ok = await save(path, method, Object.fromEntries(new FormData(form)));
      if (ok && method === "POST") form.reset();
      setBusy(false);
    }}>
      {children}
      <button className="btn small" disabled={busy}>{busy ? "Saving…" : label}</button>
    </form>
  );
}

const CourseFields = ({ c }: { c?: Course }) => (
  <>
    <label>Course name<input name="title" defaultValue={c?.title} required /></label>
    <label>Teacher<input name="teacher" defaultValue={c?.teacher} required /></label>
    <label>Description<textarea name="about" defaultValue={c?.about} required /></label>
  </>
);

const TopicFields = ({ t }: { t?: Topic }) => (
  <>
    <label>Topic title<input name="title" defaultValue={t?.title} required /></label>
    <label>Description<textarea name="description" defaultValue={t?.description} /></label>
    <label>Video link (Google Drive)<input name="driveUrl" type="url" defaultValue={link(t?.fileId)} /></label>
    <label>PDF link (Google Drive)<input name="pdfUrl" type="url" defaultValue={link(t?.pdfId)} /></label>
  </>
);

export default function Admin() {
  const { data, error, reload } = useApi<Overview>("/admin/overview");
  const [notice, setNotice] = useState("");
  if (!data) return <section className="wrap">{error || "Loading…"}</section>;

  const save: Save = async (path, method, body) => {
    try {
      await api(`/admin${path}`, method, body);
      setNotice(method === "DELETE" ? "Deleted." : "Saved.");
      reload();
      return true;
    } catch (err) {
      setNotice((err as Error).message);
      return false;
    }
  };
  const remove = (path: string, name: string) => confirm(`Delete "${name}"? This cannot be undone.`) && save(path, "DELETE");

  return (
    <section className="wrap">
      <h1>Admin dashboard</h1>
      <div className="cards">{[["Users", data.total], ["Enrollments", data.enrollments], ["Courses", data.courses.length]].map(([k, v]) => <div className="card stat" key={k}><strong>{v}</strong><p>{k}</p></div>)}</div>
      {notice && <button className="toast" role="status" onClick={() => setNotice("")}>{notice} ✕</button>}

      <h2>Courses and classes</h2>
      <details className="panel">
        <summary>+ Add a new course</summary>
        <Form path="/courses" method="POST" save={save} label="Add course"><CourseFields /></Form>
      </details>
      {data.courses.map((c) => (
        <details className="panel" key={c.slug}>
          <summary>{c.title} ({c.lessons?.length ?? 0} classes)</summary>
          <Form path={`/courses/${c.slug}`} method="PATCH" save={save} label="Save course"><CourseFields c={c} /></Form>
          <button className="danger" onClick={() => remove(`/courses/${c.slug}`, c.title)}>Delete course</button>
          <h3>Classes</h3>
          {c.lessons?.map((t, i) => (
            <details className="panel" key={t.id}>
              <summary>{i + 1}. {t.title} {t.fileId ? "· Video" : ""} {t.pdfId ? "· PDF" : ""}</summary>
              <Form path={`/courses/${c.slug}/lessons/${t.id}`} method="PATCH" save={save} label="Save class"><TopicFields t={t} /></Form>
              <button className="danger" onClick={() => remove(`/courses/${c.slug}/lessons/${t.id}`, t.title)}>Delete class</button>
            </details>
          ))}
          <details className="panel">
            <summary>+ Add a class</summary>
            <Form path={`/courses/${c.slug}/lessons`} method="POST" save={save} label="Add class"><TopicFields /></Form>
          </details>
        </details>
      ))}

      <h2>Latest students</h2>
      <div className="scroll"><table>
        <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>ID</th><th>Dept</th><th>Batch</th></tr></thead>
        <tbody>{data.students.map((s) => <tr key={s.email}><td>{s.name}</td><td>{s.email}</td><td>{s.phone}</td><td>{s.studentId}</td><td>{s.department}</td><td>{s.batch}</td></tr>)}</tbody>
      </table></div>
    </section>
  );
}
