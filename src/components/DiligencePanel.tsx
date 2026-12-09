import { useState } from "react";
import { Download, FileText, Square } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { downloadMarkdown } from "@/lib/venture";

export function DiligencePanel({ projectId, demo, title }: { projectId: string; demo: boolean; title: string }) {
  const [memo, setMemo] = useState(""), [busy, setBusy] = useState(false), [ctrl, setCtrl] = useState<AbortController | null>(null);
  async function run() {
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token;
    if (!token) { toast.error("Sign in to generate a diligence memo."); return; }
    const c = new AbortController(); setCtrl(c); setBusy(true); setMemo("");
    try {
      const res = await fetch("/api/venture-diligence", { method: "POST", signal: c.signal, headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify({ projectId }) });
      if (!res.ok || !res.body) throw new Error((await res.text()) || "Memo unavailable");
      const reader = res.body.getReader(), dec = new TextDecoder();
      for (;;) { const { done, value } = await reader.read(); if (done) break; setMemo(m => m + dec.decode(value, { stream: true })); }
    } catch (e) { if (!c.signal.aborted) toast.error(e instanceof Error ? e.message : "Memo failed"); }
    finally { setBusy(false); setCtrl(null); }
  }
  return <section><div className="flex flex-wrap items-center justify-between gap-3"><h2 className="flex items-center gap-2 font-semibold"><FileText className="h-4 w-4 text-primary"/>Technical diligence memo</h2><div className="flex gap-2">{busy ? <Button size="sm" variant="outline" onClick={() => ctrl?.abort()}><Square/>Stop</Button> : <Button size="sm" onClick={() => void run()}>Generate memo</Button>}<Button size="sm" variant="ghost" disabled={!memo || busy} onClick={() => downloadMarkdown("slyk-diligence-memo.md", `# ${title} — diligence memo\n\n${memo}`)}><Download/>Export</Button></div></div>
  <p className="mt-2 text-xs text-muted-foreground">Generated only from stored Slyk records. {demo ? "This venture's telemetry is illustrative, and the memo will say so." : "Unverified evidence is labelled as such."} Not investment advice.</p>
  <pre className="mt-5 min-h-40 whitespace-pre-wrap rounded-md border bg-card p-5 font-sans text-sm leading-relaxed">{memo || (busy ? "Reading evidence…" : "No memo generated yet.")}</pre></section>;
}