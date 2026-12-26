"use client";
import Link from "next/link";
import { CourseCards } from "@/components/CourseCards";
import { Course, useApi, useUser } from "@/lib/api";

export default function Dashboard() {
  const { user, isPending } = useUser();
  const { data } = useApi<Course[]>(user ? "/courses/mine" : null);
  if (isPending) return <section className="wrap">Loading…</section>;
  if (!user) return <section className="wrap"><Link className="btn" href="/login">Log in to see your courses</Link></section>;
  return (
    <section className="wrap">
      <h1>Hello, {user.name}</h1>
      <p>{user.studentId}, {user.department}, batch {user.batch}</p>
      <h2>My courses</h2>
      {data?.length === 0 ? <p>No courses yet. <Link href="/#courses">Choose one</Link>.</p> : <CourseCards list={data ?? []} />}
    </section>
  );
}
