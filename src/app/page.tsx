"use client";
import Link from "next/link";
import { useState } from "react";
import { CourseCards } from "@/components/CourseCards";
import { Reveal } from "@/components/Reveal";
import { Course, useApi } from "@/lib/api";

const reasons = [
  ["পিছিয়ে পড়লে", "পড়াশোনায় পিছিয়ে গেলে নিজের গতিতে শুরু থেকে বুঝে নিতে পারবেন।"],
  ["ক্লাস মিস হলে", "ইউনিভার্সিটির কোনো ক্লাস ধরতে না পারলে আমাদের ক্লাস দেখে সেটি কভার করতে পারবেন।"],
  ["এগিয়ে থাকতে চাইলে", "ক্লাসে পড়ানোর আগেই টপিক দেখে রেখে একটু এগিয়ে থাকতে পারবেন।"],
];
const people = [["MD Siam Parvez", "siam", "C Programming"], ["KM Adnan Samin", "adnan", "Software Engineering and Computer Fundamentals"]];

export default function Home() {
  const { data, error } = useApi<Course[]>("/courses");
  const [query, setQuery] = useState("");
  const found = data?.filter((c) => `${c.title} ${c.teacher}`.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>Missed a class? Catch up. Want to lead? Start early.</h1>
          <p>Free video lessons for first semester students, taught by students of DIU.</p>
          <Link className="btn light" href="#courses">Explore courses</Link>
          <Link className="btn line" href="/register">Create free account</Link>
        </div>
        <svg viewBox="0 0 400 200" aria-hidden><path d="M0 200 120 70l60 65L270 20l130 180" /></svg>
      </section>
      <section id="courses" className="wrap"><h2>Courses</h2>
        <input className="search" type="search" aria-label="Search courses" placeholder="Search by course or teacher" value={query} onChange={(e) => setQuery(e.target.value)} />
        {error ? <p role="alert">{error}</p> : found ? <CourseCards list={found} /> : <p>Loading courses…</p>}
        {found?.length === 0 && <p>No course found.</p>}
      </section>
      <section id="about" className="band" lang="bn">
        <Reveal className="wrap">
          <h2>কেন আমরা Origin Academy বানালাম</h2>
          <p className="lead">ইউনিভার্সিটিতে একটি ক্লাস বাদ পড়লেই পরের টপিকগুলো কঠিন লাগতে পারে। আমরা চাই, সে জন্য কারও শেখা যেন থেমে না যায়।</p>
          <div className="cards">{reasons.map(([h, p]) => <div className="card" key={h}><h3>{h}</h3><p>{p}</p></div>)}</div>
        </Reveal>
      </section>
      <section id="teachers" className="wrap">
        <Reveal>
          <h2>Founders and teachers</h2>
          <div className="people">{people.map(([n, img, sub]) => <figure key={n}><img src={`/images/${img}.jpg`} alt={n} /><figcaption><strong>{n}</strong><p>{sub}</p><small>SWE, batch 263</small></figcaption></figure>)}</div>
        </Reveal>
      </section>
    </>
  );
}
