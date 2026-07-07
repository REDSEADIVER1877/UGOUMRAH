import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import PageHeader from "@/components/ui/PageHeader";
import Modal from "@/components/ui/Modal";
import { FormField, Input, Textarea } from "@/components/ui/FormField";

type Row = Record<string, unknown>;

const SECTIONS = ["hero", "steps", "timeline", "pillars", "rituals", "preparation", "duas", "faq"];

export default function FaithJourney() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<{ open: boolean; row?: Row }>({ open: false });
  const [form, setForm] = useState<{ section: string; contentText: string }>({ section: "", contentText: "" });
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    setRows(await api.faithJourney.list());
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openEdit = (row: Row) => {
    setForm({ section: row.section as string, contentText: JSON.stringify(row.content ?? {}, null, 2) });
    setModal({ open: true, row });
  };

  const openNew = () => {
    setForm({ section: "", contentText: "{}" });
    setModal({ open: true });
  };

  const save = async () => {
    setSaving(true);
    try {
      let content: unknown;
      try { content = JSON.parse(form.contentText); } catch { content = form.contentText; }
      await api.faithJourney.update(form.section, { content });
      setModal({ open: false }); load();
    } finally { setSaving(false); }
  };

  return (
    <div className="p-6">
      <PageHeader title="Faith Journey" description="Manage faith journey content sections" action={
        <button onClick={openNew} className="px-3 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90">+ New Section</button>
      } />
      {loading ? (
        <div className="text-muted-foreground text-sm">Loading…</div>
      ) : (
        <div className="space-y-3">
          {SECTIONS.filter(s => !rows.find(r => r.section === s)).length > 0 && (
            <div className="text-sm text-muted-foreground mb-2">Missing sections: {SECTIONS.filter(s => !rows.find(r => r.section === s)).join(", ")}</div>
          )}
          {rows.map((row) => (
            <div key={row.section as string} className="border border-border rounded-xl p-4 flex items-center justify-between hover:bg-muted/20 transition-colors">
              <div>
                <div className="font-medium text-sm">{row.section as string}</div>
                <div className="text-xs text-muted-foreground mt-0.5">Updated: {row.updatedAt ? new Date(row.updatedAt as string).toLocaleDateString() : "—"}</div>
              </div>
              <button onClick={() => openEdit(row)} className="text-xs px-3 py-1.5 rounded-lg bg-muted hover:bg-muted/80 text-muted-foreground">Edit</button>
            </div>
          ))}
          {rows.length === 0 && <div className="border border-dashed border-border rounded-xl p-8 text-center text-muted-foreground text-sm">No sections yet. Add your first section.</div>}
        </div>
      )}
      <Modal open={modal.open} onClose={() => setModal({ open: false })} title={modal.row ? `Edit: ${form.section}` : "New Section"} size="lg">
        <div className="space-y-4">
          {!modal.row && (
            <FormField label="Section Key">
              <Input
                value={form.section}
                onChange={e => setForm(f => ({ ...f, section: e.target.value }))}
                placeholder="e.g. hero, steps, rituals"
                list="section-suggestions"
              />
              <datalist id="section-suggestions">
                {SECTIONS.map(s => <option key={s} value={s} />)}
              </datalist>
            </FormField>
          )}
          <FormField label="Content (JSON)" hint="Enter valid JSON object representing the section content">
            <Textarea
              rows={12}
              value={form.contentText}
              onChange={e => setForm(f => ({ ...f, contentText: e.target.value }))}
              className="font-mono text-xs"
            />
          </FormField>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <button onClick={() => setModal({ open: false })} className="px-4 py-2 text-sm rounded-lg border border-border hover:bg-muted">Cancel</button>
          <button onClick={save} disabled={saving} className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-60">{saving ? "Saving…" : "Save"}</button>
        </div>
      </Modal>
    </div>
  );
}
