"use client";
import { api, Course, useApi } from "@/lib/api";

type Overview = { total: number; enrollments: number; courses: Course[]; students: Record<string, string>[] };

export default function Admin() {
  const { data, error, reload } = useApi<Overview>("/admin/overview");
  if (!data) return <section className="wrap">{error || "Loading…"}</section>;

  async function add(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const { slug, ...lesson } = Object.fromEntries(new FormData(form)) as Record<string, string>;
    try {
      await api(`/admin/courses/${slug}/lessons`, "POST", lesson);
      form.reset();
      reload();
    } catch (err) {
      alert((err as Error).message);
    }
  }

  return (
    <section className="wrap">
      <h1>Admin dashboard</h1>
      <div className="cards">{[["Users", data.total], ["Enrollments", data.enrollments], ["Courses", data.courses.length]].map(([k, v]) => <div className="card stat" key={k}><strong>{v}</strong><p>{k}</p></div>)}</div>
      <h2>Add a lesson</h2>
      <form className="row" onSubmit={add}>
        <select name="slug" aria-label="Course">{data.courses.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}</select>
        <input name="title" placeholder="Lesson title" required />
        <input name="driveUrl" type="url" placeholder="Google Drive file link" required />
        <button className="btn">Add lesson</button>
      </form>
      {data.courses.map((c) => (
        <div key={c.slug}>
          <h3>{c.title}</h3>
          {c.lessons?.map((l) => <p className="line-item" key={l.id}>{l.title}<button onClick={() => confirm(`Delete "${l.title}"?`) && api(`/admin/courses/${c.slug}/lessons/${l.id}`, "DELETE").then(reload)}>Delete</button></p>)}
        </div>
      ))}
      <h2>Latest students</h2>
      <div className="scroll"><table>
        <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>ID</th><th>Dept</th><th>Batch</th></tr></thead>
        <tbody>{data.students.map((s) => <tr key={s.email}><td>{s.name}</td><td>{s.email}</td><td>{s.phone}</td><td>{s.studentId}</td><td>{s.department}</td><td>{s.batch}</td></tr>)}</tbody>
      </table></div>
    </section>
  );
}
