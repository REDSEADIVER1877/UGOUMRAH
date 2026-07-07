import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import PageHeader from "@/components/ui/PageHeader";
import DataTable from "@/components/ui/DataTable";
import StatusBadge from "@/components/ui/StatusBadge";
import Modal from "@/components/ui/Modal";
import { FormField, Input, Textarea, Select } from "@/components/ui/FormField";

type Row = Record<string, unknown>;

export default function Countries() {
  const [rows, setRows] = useState<Row[]>([]);
  const [destinations, setDestinations] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<{ open: boolean; row?: Row }>({ open: false });
  const [form, setForm] = useState<Row>({});
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    const [c, d] = await Promise.all([api.countries.list(), api.destinations.list()]);
    setRows(c); setDestinations(d); setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openNew = () => { setForm({ status: "draft" }); setModal({ open: true }); };
  const openEdit = (row: Row) => { setForm({ ...row }); setModal({ open: true, row }); };

  const save = async () => {
    setSaving(true);
    try {
      if (modal.row) await api.countries.update(modal.row.id as number, form);
      else await api.countries.create(form);
      setModal({ open: false }); load();
    } finally { setSaving(false); }
  };

  const remove = async (id: number) => {
    if (!confirm("Delete this country?")) return;
    await api.countries.delete(id); load();
  };

  const columns = [
    { key: "id", label: "ID", width: "w-12" },
    { key: "name", label: "Name" },
    { key: "countryCode", label: "Code", width: "w-16" },
    { key: "status", label: "Status", render: (v: unknown) => <StatusBadge status={String(v ?? "draft")} /> },
    { key: "isFeatured", label: "Featured", render: (v: unknown) => v ? "⭐" : "—" },
    {
      key: "_actions", label: "", width: "w-32",
      render: (_: unknown, row: Row) => (
        <div className="flex gap-2">
          <button onClick={(e) => { e.stopPropagation(); openEdit(row); }} className="text-xs px-2 py-1 rounded bg-muted hover:bg-muted/80 text-muted-foreground">Edit</button>
          <button onClick={(e) => { e.stopPropagation(); remove(row.id as number); }} className="text-xs px-2 py-1 rounded bg-red-500/10 hover:bg-red-500/20 text-red-500">Delete</button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6">
      <PageHeader title="Countries" description="Country catalog" action={
        <button onClick={openNew} className="px-3 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90">+ New</button>
      } />
      <DataTable columns={columns} data={rows} loading={loading} />
      <Modal open={modal.open} onClose={() => setModal({ open: false })} title={modal.row ? "Edit Country" : "New Country"} size="lg">
        <div className="grid grid-cols-2 gap-4">
          <FormField label="Name" required><Input value={String(form.name ?? "")} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} /></FormField>
          <FormField label="Slug" required><Input value={String(form.slug ?? "")} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} /></FormField>
          <FormField label="Country Code"><Input value={String(form.countryCode ?? "")} onChange={e => setForm(f => ({ ...f, countryCode: e.target.value }))} placeholder="SA" maxLength={3} /></FormField>
          <FormField label="Destination">
            <Select value={String(form.destinationId ?? "")} onChange={e => setForm(f => ({ ...f, destinationId: Number(e.target.value) || undefined }))}>
              <option value="">— None —</option>
              {destinations.map((d) => <option key={d.id as number} value={d.id as number}>{d.name as string}</option>)}
            </Select>
          </FormField>
          <FormField label="Status">
            <Select value={String(form.status ?? "draft")} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </Select>
          </FormField>
          <FormField label="Image URL"><Input value={String(form.imageUrl ?? "")} onChange={e => setForm(f => ({ ...f, imageUrl: e.target.value }))} /></FormField>
          <div className="col-span-2"><FormField label="Description"><Textarea rows={3} value={String(form.description ?? "")} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} /></FormField></div>
          <FormField label="SEO Title"><Input value={String(form.seoTitle ?? "")} onChange={e => setForm(f => ({ ...f, seoTitle: e.target.value }))} /></FormField>
          <FormField label="SEO Description"><Input value={String(form.seoDescription ?? "")} onChange={e => setForm(f => ({ ...f, seoDescription: e.target.value }))} /></FormField>
        </div>
        <div className="flex gap-4 mt-4">
          <label className="flex items-center gap-2 text-sm cursor-pointer"><input type="checkbox" checked={Boolean(form.isFeatured)} onChange={e => setForm(f => ({ ...f, isFeatured: e.target.checked }))} /> Featured</label>
          <label className="flex items-center gap-2 text-sm cursor-pointer"><input type="checkbox" checked={Boolean(form.isActive ?? true)} onChange={e => setForm(f => ({ ...f, isActive: e.target.checked }))} /> Active</label>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <button onClick={() => setModal({ open: false })} className="px-4 py-2 text-sm rounded-lg border border-border hover:bg-muted">Cancel</button>
          <button onClick={save} disabled={saving} className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-60">{saving ? "Saving…" : "Save"}</button>
        </div>
      </Modal>
    </div>
  );
}
