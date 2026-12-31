"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { postJson } from "@/components/LeadFields";

export default function ComplaintStatus({ id, status }: { id: number; status: string }) {
  const router = useRouter();
  const [err, setErr] = useState("");
  return (
    <>
      <select
        aria-label="Complaint status" value={status}
        onChange={async (e) => {
          setErr("");
          const r = await postJson(`/api/admin/complaints/${id}`, { status: e.target.value });
          if (!r.ok) return setErr(r.data.error || "Failed");
          router.refresh();
        }}
      >
        <option value="open">Open</option><option value="in_progress">In progress</option><option value="resolved">Resolved</option>
      </select>
      {err && <div className="err">{err}</div>}
    </>
  );
}
