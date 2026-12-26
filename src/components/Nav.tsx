"use client";
import Link from "next/link";
import { authClient, useUser } from "@/lib/api";

export function Nav() {
  const { user, isPending } = useUser();
  return (
    <header>
      <div className="wrap bar">
        <Link href="/"><img src="/logo/logo.png" alt="Origin Academy" /></Link>
        <nav>
          <Link href="/#courses">Courses</Link>
          <Link href="/#about">About</Link>
          <Link href="/#teachers">Teachers</Link>
          {!isPending && !user && <Link className="btn small" href="/login">Log in</Link>}
          {user && <Link href={user.role === "ADMIN" ? "/admin" : "/dashboard"}>{user.role === "ADMIN" ? "Admin" : "My courses"}</Link>}
          {user && <button className="btn small logout" onClick={async () => { await authClient.signOut(); window.location.assign("/"); }}>Log out</button>}
        </nav>
      </div>
    </header>
  );
}
