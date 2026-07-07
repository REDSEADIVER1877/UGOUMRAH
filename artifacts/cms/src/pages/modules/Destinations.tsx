import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import PageHeader from "@/components/ui/PageHeader";
import DataTable from "@/components/ui/DataTable";
import Modal from "@/components/ui/Modal";
import { FormField, Input, Textarea } from "@/components/ui/FormField";

type Row = Record<string, unknown>;

export default function Destinations() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<{ open: boolean; row?: Row }>({ open: false });
  const [form, setForm] = useState<Row>({});
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<number | null>(null);

  const load = async () => {
    setLoading(true);
    const data = await api.destinations.list();
    setRows(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openNew = () => { setForm({}); setModal({ open: true }); };
  const openEdit = (row: Row) => { setForm({ ...row }); setModal({ open: true, row }); };

  const save = async () => {
    setSaving(true);
    try {
      if (modal.row) await api.destinations.update(modal.row.id as number, form);
      else await api.destinations.create(form);
      setModal({ open: false });
      load();
    } finally { setSaving(false); }
  };

  const remove = async (id: number) => {
    if (!confirm("Delete this destination?")) return;
    setDeleting(id);
    await api.destinations.delete(id);
    setDeleting(null);
    load();
  };

  const columns = [
    { key: "id", label: "ID", width: "w-12" },
    { key: "name", label: "Name" },
    { key: "slug", label: "Slug" },
    { key: "region", label: "Region" },
    { key: "isActive", label: "Active", render: (v: unknown) => v ? "✓" : "—" },
    {
      key: "_actions", label: "", width: "w-32",
      render: (_: unknown, row: Row) => (
        <div className="flex gap-2">
          <button onClick={(e) => { e.stopPropagation(); openEdit(row); }} className="text-xs px-2 py-1 rounded bg-muted hover:bg-muted/80 text-muted-foreground">Edit</button>
          <button onClick={(e) => { e.stopPropagation(); remove(row.id as number); }} disabled={deleting === row.id} className="text-xs px-2 py-1 rounded bg-red-500/10 hover:bg-red-500/20 text-red-500">Delete</button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6">
      <PageHeader title="Destinations" description="Top-level geographic regions" action={
        <button onClick={openNew} className="px-3 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90">+ New</button>
      } />
      <DataTable columns={columns} data={rows} loading={loading} />

      <Modal open={modal.open} onClose={() => setModal({ open: false })} title={modal.row ? "Edit Destination" : "New Destination"}>
        <div className="space-y-4">
          <FormField label="Name" required><Input value={String(form.name ?? "")} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Middle East" /></FormField>
          <FormField label="Slug" required><Input value={String(form.slug ?? "")} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} placeholder="e.g. middle-east" /></FormField>
          <FormField label="Region"><Input value={String(form.region ?? "")} onChange={e => setForm(f => ({ ...f, region: e.target.value }))} /></FormField>
          <FormField label="Description"><Textarea rows={3} value={String(form.description ?? "")} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} /></FormField>
          <FormField label="Image URL"><Input value={String(form.imageUrl ?? "")} onChange={e => setForm(f => ({ ...f, imageUrl: e.target.value }))} /></FormField>
          <FormField label="Sort Order"><Input type="number" value={String(form.sortOrder ?? 0)} onChange={e => setForm(f => ({ ...f, sortOrder: Number(e.target.value) }))} /></FormField>
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input type="checkbox" checked={Boolean(form.isActive ?? true)} onChange={e => setForm(f => ({ ...f, isActive: e.target.checked }))} />
            Active
          </label>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <button onClick={() => setModal({ open: false })} className="px-4 py-2 text-sm rounded-lg border border-border hover:bg-muted">Cancel</button>
          <button onClick={save} disabled={saving} className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-60">{saving ? "Saving…" : "Save"}</button>
        </div>
      </Modal>
    </div>
  );
}
