import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import PageHeader from "@/components/ui/PageHeader";
import DataTable from "@/components/ui/DataTable";
import StatusBadge from "@/components/ui/StatusBadge";
import Modal from "@/components/ui/Modal";
import { FormField, Input, Textarea, Select } from "@/components/ui/FormField";

type Row = Record<string, unknown>;

export default function Packages() {
  const [rows, setRows] = useState<Row[]>([]);
  const [hotels, setHotels] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<{ open: boolean; row?: Row }>({ open: false });
  const [form, setForm] = useState<Row>({});
  const [inclusions, setInclusions] = useState("");
  const [exclusions, setExclusions] = useState("");
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    const [p, h] = await Promise.all([api.packages.list(), api.umrahHotels.list()]);
    setRows(p); setHotels(h); setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openNew = () => {
    setForm({ packageType: "standard", durationDays: 10, durationNights: 9, currency: "SAR", status: "draft" });
    setInclusions(""); setExclusions("");
    setModal({ open: true });
  };

  const openEdit = async (row: Row) => {
    const full = await api.packages.get(row.id as number);
    setForm({ ...full });
    setInclusions(((full.inclusions as Row[]) ?? []).filter(i => i.type === "inclusion").map(i => i.text).join("\n"));
    setExclusions(((full.inclusions as Row[]) ?? []).filter(i => i.type === "exclusion").map(i => i.text).join("\n"));
    setModal({ open: true, row });
  };

  const save = async () => {
    setSaving(true);
    try {
      const payload = {
        ...form,
        inclusions: inclusions.split("\n").filter(Boolean),
        exclusions: exclusions.split("\n").filter(Boolean),
      };
      if (modal.row) await api.packages.update(modal.row.id as number, payload);
      else await api.packages.create(payload);
      setModal({ open: false }); load();
    } finally { setSaving(false); }
  };

  const remove = async (id: number) => {
    if (!confirm("Delete this package?")) return;
    await api.packages.delete(id); load();
  };

  const makkahHotels = hotels.filter(h => h.location === "makkah");
  const madinahHotels = hotels.filter(h => h.location === "madinah");

  const columns = [
    { key: "id", label: "ID", width: "w-12" },
    { key: "name", label: "Name" },
    { key: "packageType", label: "Type" },
    { key: "durationDays", label: "Days" },
    { key: "basePrice", label: "Price", render: (v: unknown, row: Row) => v ? `${v} ${row.currency}` : "—" },
    { key: "status", label: "Status", render: (v: unknown) => <StatusBadge status={String(v ?? "draft")} /> },
    { key: "isFeatured", label: "⭐", render: (v: unknown) => v ? "⭐" : "—" },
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
      <PageHeader title="Packages" description="Umrah travel packages" action={
        <button onClick={openNew} className="px-3 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90">+ New</button>
      } />
      <DataTable columns={columns} data={rows} loading={loading} />
      <Modal open={modal.open} onClose={() => setModal({ open: false })} title={modal.row ? "Edit Package" : "New Package"} size="xl">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Name" required><Input value={String(form.name ?? "")} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} /></FormField>
            <FormField label="Slug" required><Input value={String(form.slug ?? "")} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} /></FormField>
            <FormField label="Package Type">
              <Select value={String(form.packageType ?? "standard")} onChange={e => setForm(f => ({ ...f, packageType: e.target.value }))}>
                {["standard", "economy", "premium", "luxury", "vip"].map(t => <option key={t} value={t}>{t}</option>)}
              </Select>
            </FormField>
            <FormField label="Status">
              <Select value={String(form.status ?? "draft")} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </Select>
            </FormField>
            <FormField label="Duration (Days)"><Input type="number" value={String(form.durationDays ?? 10)} onChange={e => setForm(f => ({ ...f, durationDays: Number(e.target.value) }))} /></FormField>
            <FormField label="Duration (Nights)"><Input type="number" value={String(form.durationNights ?? 9)} onChange={e => setForm(f => ({ ...f, durationNights: Number(e.target.value) }))} /></FormField>
            <FormField label="Makkah Nights"><Input type="number" value={String(form.makkahNights ?? 0)} onChange={e => setForm(f => ({ ...f, makkahNights: Number(e.target.value) }))} /></FormField>
            <FormField label="Madinah Nights"><Input type="number" value={String(form.madinahNights ?? 0)} onChange={e => setForm(f => ({ ...f, madinahNights: Number(e.target.value) }))} /></FormField>
            <FormField label="Base Price"><Input type="number" value={String(form.basePrice ?? "")} onChange={e => setForm(f => ({ ...f, basePrice: Number(e.target.value) || undefined }))} /></FormField>
            <FormField label="Currency">
              <Select value={String(form.currency ?? "SAR")} onChange={e => setForm(f => ({ ...f, currency: e.target.value }))}>
                {["SAR", "USD", "GBP", "EUR", "MYR", "IDR"].map(c => <option key={c} value={c}>{c}</option>)}
              </Select>
            </FormField>
            <FormField label="Makkah Hotel">
              <Select value={String(form.makkahHotelId ?? "")} onChange={e => setForm(f => ({ ...f, makkahHotelId: Number(e.target.value) || undefined }))}>
                <option value="">— None —</option>
                {makkahHotels.map(h => <option key={h.id as number} value={h.id as number}>{h.name as string}</option>)}
              </Select>
            </FormField>
            <FormField label="Madinah Hotel">
              <Select value={String(form.madinahHotelId ?? "")} onChange={e => setForm(f => ({ ...f, madinahHotelId: Number(e.target.value) || undefined }))}>
                <option value="">— None —</option>
                {madinahHotels.map(h => <option key={h.id as number} value={h.id as number}>{h.name as string}</option>)}
              </Select>
            </FormField>
            <FormField label="Departure City"><Input value={String(form.departureCity ?? "")} onChange={e => setForm(f => ({ ...f, departureCity: e.target.value }))} /></FormField>
            <FormField label="Image URL"><Input value={String(form.imageUrl ?? "")} onChange={e => setForm(f => ({ ...f, imageUrl: e.target.value }))} /></FormField>
            <div className="col-span-2"><FormField label="Description"><Textarea rows={2} value={String(form.description ?? "")} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} /></FormField></div>
            <div className="col-span-2"><FormField label="Highlights"><Textarea rows={2} value={String(form.highlights ?? "")} onChange={e => setForm(f => ({ ...f, highlights: e.target.value }))} /></FormField></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Inclusions (one per line)"><Textarea rows={4} value={inclusions} onChange={e => setInclusions(e.target.value)} /></FormField>
            <FormField label="Exclusions (one per line)"><Textarea rows={4} value={exclusions} onChange={e => setExclusions(e.target.value)} /></FormField>
          </div>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-sm cursor-pointer"><input type="checkbox" checked={Boolean(form.isFeatured)} onChange={e => setForm(f => ({ ...f, isFeatured: e.target.checked }))} /> Featured</label>
            <label className="flex items-center gap-2 text-sm cursor-pointer"><input type="checkbox" checked={Boolean(form.isActive ?? true)} onChange={e => setForm(f => ({ ...f, isActive: e.target.checked }))} /> Active</label>
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <button onClick={() => setModal({ open: false })} className="px-4 py-2 text-sm rounded-lg border border-border hover:bg-muted">Cancel</button>
          <button onClick={save} disabled={saving} className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-60">{saving ? "Saving…" : "Save"}</button>
        </div>
      </Modal>
    </div>
  );
}
