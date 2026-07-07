import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import PageHeader from "@/components/ui/PageHeader";
import DataTable from "@/components/ui/DataTable";
import StatusBadge from "@/components/ui/StatusBadge";
import Modal from "@/components/ui/Modal";
import { FormField, Input, Textarea, Select } from "@/components/ui/FormField";

type Row = Record<string, unknown>;

export default function Accommodations() {
  const [rows, setRows] = useState<Row[]>([]);
  const [countries, setCountries] = useState<Row[]>([]);
  const [cities, setCities] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<{ open: boolean; row?: Row }>({ open: false });
  const [form, setForm] = useState<Row>({});
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    const [a, cn, ct] = await Promise.all([api.accommodations.list(), api.countries.list(), api.cities.list()]);
    setRows(a); setCountries(cn); setCities(ct); setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const save = async () => {
    setSaving(true);
    try {
      if (modal.row) await api.accommodations.update(modal.row.id as number, form);
      else await api.accommodations.create(form);
      setModal({ open: false }); load();
    } finally { setSaving(false); }
  };

  const remove = async (id: number) => {
    if (!confirm("Delete this accommodation?")) return;
    await api.accommodations.delete(id); load();
  };

  const columns = [
    { key: "id", label: "ID", width: "w-12" },
    { key: "name", label: "Name" },
    { key: "brand", label: "Brand" },
    { key: "category", label: "Category" },
    { key: "stars", label: "Stars", render: (v: unknown) => "★".repeat(Number(v ?? 0)) },
    { key: "status", label: "Status", render: (v: unknown) => <StatusBadge status={String(v ?? "draft")} /> },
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
      <PageHeader title="Accommodations" description="Hotels, resorts, and stays" action={
        <button onClick={() => { setForm({ category: "resort", stars: 5, status: "draft" }); setModal({ open: true }); }} className="px-3 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90">+ New</button>
      } />
      <DataTable columns={columns} data={rows} loading={loading} />
      <Modal open={modal.open} onClose={() => setModal({ open: false })} title={modal.row ? "Edit Accommodation" : "New Accommodation"} size="xl">
        <div className="grid grid-cols-2 gap-4">
          <FormField label="Name" required><Input value={String(form.name ?? "")} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} /></FormField>
          <FormField label="Slug" required><Input value={String(form.slug ?? "")} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} /></FormField>
          <FormField label="Brand"><Input value={String(form.brand ?? "")} onChange={e => setForm(f => ({ ...f, brand: e.target.value }))} /></FormField>
          <FormField label="Category">
            <Select value={String(form.category ?? "resort")} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
              {["resort", "hotel", "boutique", "villa", "apartment", "hostel"].map(t => <option key={t} value={t}>{t}</option>)}
            </Select>
          </FormField>
          <FormField label="Stars"><Input type="number" min={1} max={7} value={String(form.stars ?? 5)} onChange={e => setForm(f => ({ ...f, stars: Number(e.target.value) }))} /></FormField>
          <FormField label="Status">
            <Select value={String(form.status ?? "draft")} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </Select>
          </FormField>
          <FormField label="Country">
            <Select value={String(form.countryId ?? "")} onChange={e => setForm(f => ({ ...f, countryId: Number(e.target.value) || undefined }))}>
              <option value="">— None —</option>
              {countries.map(c => <option key={c.id as number} value={c.id as number}>{c.name as string}</option>)}
            </Select>
          </FormField>
          <FormField label="City">
            <Select value={String(form.cityId ?? "")} onChange={e => setForm(f => ({ ...f, cityId: Number(e.target.value) || undefined }))}>
              <option value="">— None —</option>
              {cities.map(c => <option key={c.id as number} value={c.id as number}>{c.name as string}</option>)}
            </Select>
          </FormField>
          <FormField label="Tagline"><Input value={String(form.tagline ?? "")} onChange={e => setForm(f => ({ ...f, tagline: e.target.value }))} /></FormField>
          <FormField label="Address"><Input value={String(form.address ?? "")} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} /></FormField>
          <FormField label="Hero Image URL"><Input value={String(form.heroImage ?? "")} onChange={e => setForm(f => ({ ...f, heroImage: e.target.value }))} /></FormField>
          <FormField label="Website URL"><Input value={String(form.websiteUrl ?? "")} onChange={e => setForm(f => ({ ...f, websiteUrl: e.target.value }))} /></FormField>
          <div className="col-span-2"><FormField label="Overview"><Textarea rows={3} value={String(form.overviewText ?? "")} onChange={e => setForm(f => ({ ...f, overviewText: e.target.value }))} /></FormField></div>
          <FormField label="SEO Title"><Input value={String(form.seoTitle ?? "")} onChange={e => setForm(f => ({ ...f, seoTitle: e.target.value }))} /></FormField>
          <FormField label="SEO Description"><Input value={String(form.seoDescription ?? "")} onChange={e => setForm(f => ({ ...f, seoDescription: e.target.value }))} /></FormField>
        </div>
        <div className="flex gap-4 mt-3">
          <label className="flex items-center gap-2 text-sm cursor-pointer"><input type="checkbox" checked={Boolean(form.isFeatured)} onChange={e => setForm(f => ({ ...f, isFeatured: e.target.checked }))} /> Featured</label>
          <label className="flex items-center gap-2 text-sm cursor-pointer"><input type="checkbox" checked={Boolean(form.isLuxury)} onChange={e => setForm(f => ({ ...f, isLuxury: e.target.checked }))} /> Luxury</label>
          <label className="flex items-center gap-2 text-sm cursor-pointer"><input type="checkbox" checked={Boolean(form.isNew)} onChange={e => setForm(f => ({ ...f, isNew: e.target.checked }))} /> New</label>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <button onClick={() => setModal({ open: false })} className="px-4 py-2 text-sm rounded-lg border border-border hover:bg-muted">Cancel</button>
          <button onClick={save} disabled={saving} className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-60">{saving ? "Saving…" : "Save"}</button>
        </div>
      </Modal>
    </div>
  );
}
