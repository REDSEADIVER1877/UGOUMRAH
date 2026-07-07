import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import PageHeader from "@/components/ui/PageHeader";
import DataTable from "@/components/ui/DataTable";
import StatusBadge from "@/components/ui/StatusBadge";
import Modal from "@/components/ui/Modal";
import { FormField, Input, Textarea, Select } from "@/components/ui/FormField";

type Row = Record<string, unknown>;
interface Day { day: number; title: string; body: string; }

export default function Tours() {
  const [rows, setRows] = useState<Row[]>([]);
  const [countries, setCountries] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<{ open: boolean; row?: Row }>({ open: false });
  const [form, setForm] = useState<Row>({});
  const [days, setDays] = useState<Day[]>([]);
  const [inclusions, setInclusions] = useState("");
  const [exclusions, setExclusions] = useState("");
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    const [t, cn] = await Promise.all([api.tours.list(), api.countries.list()]);
    setRows(t); setCountries(cn); setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openNew = () => {
    setForm({ status: "draft", numberOfDays: 1, numberOfNights: 0 });
    setDays([{ day: 1, title: "", body: "" }]);
    setInclusions(""); setExclusions("");
    setModal({ open: true });
  };

  const openEdit = async (row: Row) => {
    const full = await api.tours.get(row.id as number);
    setForm({ ...full });
    setDays(((full.days as Day[]) ?? []).map((d, i) => ({ day: i + 1, title: d.title ?? "", body: d.body ?? "" })));
    setInclusions(((full.inclusions as Row[]) ?? []).filter(i => i.type === "inclusion").map(i => i.text).join("\n"));
    setExclusions(((full.inclusions as Row[]) ?? []).filter(i => i.type === "exclusion").map(i => i.text).join("\n"));
    setModal({ open: true, row });
  };

  const addDay = () => setDays(d => [...d, { day: d.length + 1, title: "", body: "" }]);
  const removeDay = (i: number) => setDays(d => d.filter((_, j) => j !== i));
  const updateDay = (i: number, field: keyof Day, value: string | number) => setDays(d => d.map((day, j) => j === i ? { ...day, [field]: value } : day));

  const save = async () => {
    setSaving(true);
    try {
      const payload = {
        ...form,
        itinerary: days,
        inclusions: inclusions.split("\n").filter(Boolean),
        exclusions: exclusions.split("\n").filter(Boolean),
      };
      if (modal.row) await api.tours.update(modal.row.id as number, payload);
      else await api.tours.create(payload);
      setModal({ open: false }); load();
    } finally { setSaving(false); }
  };

  const remove = async (id: number) => {
    if (!confirm("Delete this tour?")) return;
    await api.tours.delete(id); load();
  };

  const columns = [
    { key: "id", label: "ID", width: "w-12" },
    { key: "name", label: "Name" },
    { key: "numberOfDays", label: "Days" },
    { key: "b2cPrice", label: "B2C Price" },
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
      <PageHeader title="Tours" description="Multi-day tour packages with itineraries" action={
        <button onClick={openNew} className="px-3 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90">+ New</button>
      } />
      <DataTable columns={columns} data={rows} loading={loading} />
      <Modal open={modal.open} onClose={() => setModal({ open: false })} title={modal.row ? "Edit Tour" : "New Tour"} size="xl">
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Name" required><Input value={String(form.name ?? "")} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} /></FormField>
            <FormField label="Slug" required><Input value={String(form.slug ?? "")} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} /></FormField>
            <FormField label="Days"><Input type="number" value={String(form.numberOfDays ?? 1)} onChange={e => setForm(f => ({ ...f, numberOfDays: Number(e.target.value) }))} /></FormField>
            <FormField label="Nights"><Input type="number" value={String(form.numberOfNights ?? 0)} onChange={e => setForm(f => ({ ...f, numberOfNights: Number(e.target.value) }))} /></FormField>
            <FormField label="B2C Price"><Input value={String(form.b2cPrice ?? "")} onChange={e => setForm(f => ({ ...f, b2cPrice: e.target.value }))} placeholder="e.g. 3500" /></FormField>
            <FormField label="B2B Price"><Input value={String(form.b2bPrice ?? "")} onChange={e => setForm(f => ({ ...f, b2bPrice: e.target.value }))} /></FormField>
            <FormField label="Country">
              <Select value={String(form.countryId ?? "")} onChange={e => setForm(f => ({ ...f, countryId: Number(e.target.value) || undefined }))}>
                <option value="">— None —</option>
                {countries.map(c => <option key={c.id as number} value={c.id as number}>{c.name as string}</option>)}
              </Select>
            </FormField>
            <FormField label="Status">
              <Select value={String(form.status ?? "draft")} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </Select>
            </FormField>
            <FormField label="Image URL"><Input value={String(form.imageUrl ?? "")} onChange={e => setForm(f => ({ ...f, imageUrl: e.target.value }))} /></FormField>
            <FormField label="Code"><Input value={String(form.code ?? "")} onChange={e => setForm(f => ({ ...f, code: e.target.value }))} /></FormField>
            <div className="col-span-2"><FormField label="Description"><Textarea rows={2} value={String(form.description ?? "")} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} /></FormField></div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium">Itinerary</h3>
              <button onClick={addDay} className="text-xs px-2 py-1 rounded bg-muted hover:bg-muted/80">+ Day</button>
            </div>
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {days.map((d, i) => (
                <div key={i} className="border border-border rounded-lg p-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-muted-foreground w-12">Day {d.day}</span>
                    <Input value={d.title} onChange={e => updateDay(i, "title", e.target.value)} placeholder="Day title" className="flex-1" />
                    <button onClick={() => removeDay(i)} className="text-xs text-red-500 px-1">✕</button>
                  </div>
                  <Textarea rows={2} value={d.body} onChange={e => updateDay(i, "body", e.target.value)} placeholder="Day description…" />
                </div>
              ))}
            </div>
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
