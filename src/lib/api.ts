"use client";
import { useCallback, useEffect, useState } from "react";
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient();
export type User = { name: string; role?: string; studentId?: string; department?: string; batch?: string };
export type Course = { slug: string; title: string; teacher: string; about: string; price: number; enrolled?: boolean; lessons?: { id: string; title: string; fileId: string; pdfId?: string; description?: string }[] };

export function useUser() {
  const { data, isPending } = authClient.useSession();
  return { user: data?.user as User | undefined, isPending };
}

export async function api<T>(path: string, method = "GET", body?: object): Promise<T> {
  const res = await fetch(`/api${path}`, { method, headers: { "Content-Type": "application/json" }, body: body && JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Could not reach the server. Please try again.");
  return data;
}

export function useApi<T>(path: string | null) {
  const [data, setData] = useState<T>();
  const [error, setError] = useState("");
  const reload = useCallback(() => {
    if (path) api<T>(path).then(setData, (e: Error) => setError(e.message));
  }, [path]);
  useEffect(reload, [reload]);
  return { data, error, reload };
}
