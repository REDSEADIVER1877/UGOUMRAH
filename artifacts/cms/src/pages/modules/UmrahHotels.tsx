import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import PageHeader from "@/components/ui/PageHeader";
import DataTable from "@/components/ui/DataTable";
import StatusBadge from "@/components/ui/StatusBadge";
import Modal from "@/components/ui/Modal";
import { FormField, Input, Textarea, Select } from "@/components/ui/FormField";

type Row = Record<string, unknown>;

export default function UmrahHotels() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<{ open: boolean; row?: Row }>({ open: false });
  const [form, setForm] = useState<Row>({});
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    setRows(await api.umrahHotels.list());
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const save = async () => {
    setSaving(true);
    try {
      if (modal.row) await api.umrahHotels.update(modal.row.id as number, form);
      else await api.umrahHotels.create(form);
      setModal({ open: false }); load();
    } finally { setSaving(false); }
  };

  const remove = async (id: number) => {
    if (!confirm("Delete this hotel?")) return;
    await api.umrahHotels.delete(id); load();
  };

  const columns = [
    { key: "id", label: "ID", width: "w-12" },
    { key: "name", label: "Name" },
    { key: "location", label: "Location", render: (v: unknown) => String(v ?? "").toUpperCase() },
    { key: "stars", label: "Stars", render: (v: unknown) => "★".repeat(Number(v ?? 0)) },
    { key: "status", label: "Status", render: (v: unknown) => <StatusBadge status={String(v ?? "published")} /> },
    { key: "isFeatured", label: "Featured", render: (v: unknown) => v ? "⭐" : "—" },
    {
      key: "_actions", label: "", width: "w-32",
      render: (_: unknown, row: Row) => (
        <div className="flex gap-2">
          <button onClick={(e) => { e.stopPropagation(); setForm({ ...row }); setModal({ open: true, row }); }} className="text-xs px-2 py-1 rounded bg-muted hover:bg-muted/80 text-muted-foreground">Edit</button>
          <button onClick={(e) => { e.stopPropagation(); remove(row.id as number); }} className="text-xs px-2 py-1 rounded bg-red-500/10 hover:bg-red-500/20 text-red-500">Delete</button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6">
      <PageHeader title="Umrah Hotels" description="Makkah and Madinah hotels for pilgrims" action={
        <button onClick={() => { setForm({ location: "makkah", stars: 5, status: "published" }); setModal({ open: true }); }} className="px-3 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90">+ New</button>
      } />
      <DataTable columns={columns} data={rows} loading={loading} />
      <Modal open={modal.open} onClose={() => setModal({ open: false })} title={modal.row ? "Edit Umrah Hotel" : "New Umrah Hotel"} size="lg">
        <div className="grid grid-cols-2 gap-4">
          <FormField label="Name" required><Input value={String(form.name ?? "")} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} /></FormField>
          <FormField label="Slug" required><Input value={String(form.slug ?? "")} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} /></FormField>
          <FormField label="Location">
            <Select value={String(form.location ?? "makkah")} onChange={e => setForm(f => ({ ...f, location: e.target.value }))}>
              <option value="makkah">Makkah</option>
              <option value="madinah">Madinah</option>
            </Select>
          </FormField>
          <FormField label="Stars"><Input type="number" min={1} max={7} value={String(form.stars ?? 5)} onChange={e => setForm(f => ({ ...f, stars: Number(e.target.value) }))} /></FormField>
          <FormField label="Status">
            <Select value={String(form.status ?? "published")} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </Select>
          </FormField>
          <FormField label="Image URL"><Input value={String(form.image ?? "")} onChange={e => setForm(f => ({ ...f, image: e.target.value }))} /></FormField>
          <div className="col-span-2"><FormField label="Address"><Input value={String(form.address ?? "")} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} /></FormField></div>
          <div className="col-span-2"><FormField label="Description"><Textarea rows={3} value={String(form.description ?? "")} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} /></FormField></div>
        </div>
        <label className="flex items-center gap-2 text-sm mt-3 cursor-pointer"><input type="checkbox" checked={Boolean(form.isFeatured)} onChange={e => setForm(f => ({ ...f, isFeatured: e.target.checked }))} /> Featured</label>
        <div className="flex justify-end gap-3 mt-6">
          <button onClick={() => setModal({ open: false })} className="px-4 py-2 text-sm rounded-lg border border-border hover:bg-muted">Cancel</button>
          <button onClick={save} disabled={saving} className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-60">{saving ? "Saving…" : "Save"}</button>
        </div>
      </Modal>
    </div>
  );
}
