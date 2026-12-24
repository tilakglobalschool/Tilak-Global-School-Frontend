'use client';
import { useEffect, useState, useCallback, useRef } from 'react';
import toast from 'react-hot-toast';
import { adminApi } from '@/lib/adminApi';
import { getUploadUrl } from '@/lib/uploadUrl';
import PageHeader    from '@/app/components/PageHeader';
import Modal         from '@/app/components/Modal';
import Badge         from '@/app/components/Badge';
import { LoadingPage } from '@/app/components/Spinner';
import { Pencil, ArrowUp, ArrowDown, Eye, EyeOff, ImageIcon, X, Upload } from 'lucide-react';

const CATEGORIES = ['Academic','Examinations','Sports','Cultural','Activities','Celebration','Competition','Workshop','Other'];
const DATE_STATUS_OPTS = [
  { value: 'confirmed', label: 'Confirmed Date' },
  { value: 'tentative', label: 'Tentative' },
  { value: 'tba',       label: 'To Be Announced' },
];
const OBJ_POSITIONS = ['center','top','bottom','left','right','center 20%','center 30%'];

// ── Reusable field components (OUTSIDE to prevent focus loss) ─────────────────
function Field({ label, children, hint }) {
  return (
    <div>
      <label className="block text-xs font-medium text-ink dark:text-gray-300 mb-1">{label}</label>
      {children}
      {hint && <p className="text-[10px] text-muted mt-0.5">{hint}</p>}
    </div>
  );
}
function TextInput({ value, onChange, placeholder, maxLength }) {
  return (
    <input value={value} onChange={onChange} placeholder={placeholder} maxLength={maxLength}
      className="w-full px-3 py-2 text-xs rounded-xl border border-line dark:border-gray-700
        bg-white dark:bg-gray-800 text-ink dark:text-gray-100
        focus:outline-none focus:ring-2 focus:ring-navy/30" />
  );
}
function TextArea({ value, onChange, rows = 3, placeholder, maxLength }) {
  return (
    <textarea value={value} onChange={onChange} rows={rows} placeholder={placeholder} maxLength={maxLength}
      className="w-full px-3 py-2 text-xs rounded-xl border border-line dark:border-gray-700
        bg-white dark:bg-gray-800 text-ink dark:text-gray-100
        focus:outline-none focus:ring-2 focus:ring-navy/30 resize-y" />
  );
}
function SelectInput({ value, onChange, opts }) {
  return (
    <select value={value} onChange={onChange}
      className="w-full px-3 py-2 text-xs rounded-xl border border-line dark:border-gray-700
        bg-white dark:bg-gray-800 text-ink dark:text-gray-100
        focus:outline-none focus:ring-2 focus:ring-navy/30">
      {opts.map(o => <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>)}
    </select>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────
export default function UpcomingEventsPage() {
  const [events,      setEvents]      = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [modal,       setModal]       = useState(false);
  const [current,     setCurrent]     = useState(null);
  const [form,        setForm]        = useState({});
  const [saving,      setSaving]      = useState(false);

  // Image state
  const [allImages,   setAllImages]   = useState([]);
  const [assignments, setAssignments] = useState({}); // slotKey → assignment
  const [imgSearch,   setImgSearch]   = useState('');
  const [pickedImg,   setPickedImg]   = useState(null);  // selected from media lib
  const [objPos,      setObjPos]      = useState('center');
  const [uploadFile,  setUploadFile]  = useState(null);
  const [uploadPrev,  setUploadPrev]  = useState('');
  const [imgSaving,   setImgSaving]   = useState(false);
  const uploadRef = useRef(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [evR, imgR, asnR] = await Promise.all([
        adminApi.upcomingEvents(),
        adminApi.gallery('?status=all&limit=200'),
        adminApi.imageAssignments(),
      ]);
      setEvents(evR.data.events);
      setAllImages(imgR.data.images);

      // Build assignment map: slotKey → assignment
      const map = {};
      for (const a of (asnR.data?.assignments || [])) {
        if (a.sectionKey === 'upcomingEvents') {
          map[a.slotKey] = a;
        }
      }
      setAssignments(map);
    } catch { toast.error('Failed to load events'); }
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  // ── Open edit modal ────────────────────────────────────────────────────────
  const openEdit = (ev) => {
    setCurrent(ev);
    setForm({
      title:            ev.title,
      category:         ev.category,
      shortDescription: ev.shortDescription,
      dateStatus:       ev.dateStatus,
      eventDate:        ev.eventDate ? ev.eventDate.substring(0, 10) : '',
      dateLabel:        ev.dateLabel,
    });
    // Pre-select current image assignment
    const existing = assignments[ev.slotKey];
    setPickedImg(existing?.mediaId || null);
    setObjPos(existing?.objectPosition || 'center');
    setUploadFile(null);
    setUploadPrev('');
    setImgSearch('');
    setModal(true);
  };

  // ── Save event content ─────────────────────────────────────────────────────
  const handleSave = async () => {
    if (!form.title?.trim())            { toast.error('Title is required'); return; }
    if (!form.shortDescription?.trim()) { toast.error('Short description is required'); return; }

    setSaving(true);
    try {
      // 1. Save event fields
      await adminApi.updateUpcomingEvent(current._id, {
        title:            form.title.trim(),
        category:         form.category,
        shortDescription: form.shortDescription.trim(),
        dateStatus:       form.dateStatus,
        dateLabel:        form.dateLabel?.trim() || '',
        eventDate:        form.dateStatus === 'confirmed' && form.eventDate ? form.eventDate : null,
      });

      // 2. Handle image: upload new if selected, then assign
      let mediaId = pickedImg?._id || pickedImg;
      if (uploadFile) {
        const fd = new FormData();
        fd.append('image',   uploadFile);
        fd.append('caption', form.title);
        fd.append('altText', form.title);
        fd.append('category','Events');
        fd.append('status',  'published');
        const up = await adminApi.uploadGallery(fd);
        mediaId = up.data.image._id;
      }

      // 3. Assign image to slot if one is selected
      if (mediaId) {
        await adminApi.assignImage({
          sectionKey:     'upcomingEvents',
          slotKey:        current.slotKey,
          mediaId,
          objectPosition: objPos,
        });
      }

      toast.success('Event saved');
      setModal(false);
      load();
    } catch (err) { toast.error(err.message || 'Save failed'); }
    setSaving(false);
  };

  // ── Remove image assignment ────────────────────────────────────────────────
  const handleRemoveImage = async () => {
    if (!assignments[current.slotKey]) return;
    setImgSaving(true);
    try {
      await adminApi.removeAssignment('upcomingEvents', current.slotKey);
      toast.success('Image removed');
      setPickedImg(null);
      load();
    } catch (err) { toast.error(err.message || 'Remove failed'); }
    setImgSaving(false);
  };

  // ── Toggle status ──────────────────────────────────────────────────────────
  const toggleStatus = async (ev) => {
    const next = ev.status === 'published' ? 'draft' : 'published';
    try {
      await adminApi.toggleUpcomingStatus(ev._id, next);
      toast.success(`Event ${next}`);
      load();
    } catch (err) { toast.error(err.message || 'Status change failed'); }
  };

  // ── Reorder ────────────────────────────────────────────────────────────────
  const moveEvent = async (index, direction) => {
    const sorted = [...events].sort((a, b) => a.displayOrder - b.displayOrder);
    const swapIdx = index + direction;
    if (swapIdx < 0 || swapIdx >= sorted.length) return;
    const a = sorted[index], b = sorted[swapIdx];
    try {
      await adminApi.reorderUpcomingEvents([
        { id: a._id, displayOrder: b.displayOrder },
        { id: b._id, displayOrder: a.displayOrder },
      ]);
      load();
    } catch (err) { toast.error(err.message || 'Reorder failed'); }
  };

  const sorted = [...events].sort((a, b) => a.displayOrder - b.displayOrder);
  const publishedImages = allImages.filter(img => img.status === 'published');
  const filteredImages  = imgSearch.trim()
    ? publishedImages.filter(img => (img.caption || img.altText || img.category || '').toLowerCase().includes(imgSearch.toLowerCase()))
    : publishedImages;

  if (loading) return <LoadingPage />;

  return (
    <div>
      <PageHeader
        title="Upcoming Events"
        subtitle="Manage the three upcoming event cards — content, images, dates and status"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {sorted.map((ev, i) => {
          const asgn    = assignments[ev.slotKey];
          const imgUrl  = asgn?.mediaId?.imageUrl ? getUploadUrl(asgn.mediaId.imageUrl) : null;
          return (
            <div key={ev._id} className="bg-white dark:bg-gray-900 border border-line dark:border-gray-700 rounded-xl shadow-sm overflow-hidden flex flex-col">
              {/* Header */}
              <div className="px-4 py-3 border-b border-line dark:border-gray-700 flex items-center justify-between">
                <span className="text-xs font-semibold text-muted uppercase tracking-wider">Event {String(i + 1).padStart(2, '0')}</span>
                <div className="flex items-center gap-1">
                  <button onClick={() => moveEvent(i, -1)} disabled={i === 0} className="p-1 rounded text-muted hover:text-navy disabled:opacity-30"><ArrowUp size={13}/></button>
                  <button onClick={() => moveEvent(i, 1)} disabled={i === sorted.length - 1} className="p-1 rounded text-muted hover:text-navy disabled:opacity-30"><ArrowDown size={13}/></button>
                </div>
              </div>

              {/* Image preview */}
              <div className="aspect-[16/10] bg-sky dark:bg-gray-800 relative overflow-hidden">
                {imgUrl ? (
                  <img src={imgUrl} alt={ev.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ImageIcon size={28} className="text-muted/40" />
                  </div>
                )}
                {imgUrl && <span className="absolute top-2 right-2 text-[9px] bg-black/50 text-white px-1.5 py-0.5 rounded">Image assigned</span>}
              </div>

              {/* Content */}
              <div className="p-4 flex-1 flex flex-col gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] uppercase tracking-wider font-semibold bg-navy/10 text-navy dark:bg-blue-900/40 dark:text-blue-300 px-2 py-0.5 rounded-full">{ev.category}</span>
                  <Badge variant={ev.status}>{ev.status}</Badge>
                </div>
                <h3 className="text-sm font-serif font-bold text-ink dark:text-gray-100 leading-snug">{ev.title}</h3>
                <p className="text-xs text-muted dark:text-gray-400 leading-relaxed line-clamp-2 flex-1">{ev.shortDescription}</p>
                <p className="text-[10px] text-red-700 dark:text-red-400 uppercase tracking-wider border-l-2 border-red-600 pl-2">
                  {ev.dateStatus === 'confirmed' && ev.eventDate
                    ? new Date(ev.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
                    : ev.dateLabel || 'Date TBC'}
                </p>
              </div>

              {/* Actions */}
              <div className="px-4 py-3 border-t border-line dark:border-gray-700 flex gap-2">
                <button onClick={() => openEdit(ev)}
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy text-white text-xs font-medium hover:bg-navy-2 transition-colors">
                  <Pencil size={12}/> Edit + Image
                </button>
                <button onClick={() => toggleStatus(ev)}
                  title={ev.status === 'published' ? 'Unpublish' : 'Publish'}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${ev.status === 'published' ? 'border-warning/40 text-warning hover:bg-warning/5' : 'border-success/40 text-success hover:bg-success/5'}`}>
                  {ev.status === 'published' ? <EyeOff size={12}/> : <Eye size={12}/>}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Edit Modal */}
      <Modal open={modal} onClose={() => setModal(false)} title={`Edit — ${current?.title}`} size="lg">
        {current && (
          <div className="space-y-4 max-h-[80vh] overflow-y-auto pr-1">

            {/* ── Event Content ── */}
            <p className="text-xs font-semibold text-navy dark:text-blue-300 uppercase tracking-wider border-b border-line dark:border-gray-700 pb-1">Event Content</p>

            <Field label="Event Title *">
              <TextInput value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="Event title" maxLength={200} />
            </Field>
            <Field label="Category">
              <SelectInput value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} opts={CATEGORIES} />
            </Field>
            <Field label="Short Description *" hint="Shown on the event card (max 500 chars)">
              <TextArea value={form.shortDescription} onChange={e => setForm(f => ({ ...f, shortDescription: e.target.value }))} rows={3} maxLength={500} />
            </Field>
            <Field label="Date Status">
              <SelectInput value={form.dateStatus} onChange={e => setForm(f => ({ ...f, dateStatus: e.target.value }))} opts={DATE_STATUS_OPTS} />
            </Field>
            {form.dateStatus === 'confirmed' && (
              <Field label="Event Date">
                <input type="date" value={form.eventDate} onChange={e => setForm(f => ({ ...f, eventDate: e.target.value }))}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-line dark:border-gray-700 bg-white dark:bg-gray-800 text-ink dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-navy/30" />
              </Field>
            )}
            {form.dateStatus !== 'confirmed' && (
              <Field label="Date Display Label" hint='e.g. "April (Date TBC)"'>
                <TextInput value={form.dateLabel} onChange={e => setForm(f => ({ ...f, dateLabel: e.target.value }))} placeholder="Custom date label" />
              </Field>
            )}

            {/* ── Event Image ── */}
            <p className="text-xs font-semibold text-navy dark:text-blue-300 uppercase tracking-wider border-b border-line dark:border-gray-700 pb-1 mt-2">Event Image</p>

            {/* Current assignment */}
            {assignments[current.slotKey]?.mediaId && (
              <div className="flex items-center gap-3 p-2 bg-sky dark:bg-gray-800 rounded-xl border border-line">
                <img src={getUploadUrl(assignments[current.slotKey].mediaId.imageUrl)} alt=""
                  className="w-16 h-12 object-cover rounded-lg border border-line shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-ink dark:text-gray-100 truncate">Current image assigned</p>
                  <p className="text-[10px] text-muted">Position: {assignments[current.slotKey].objectPosition}</p>
                </div>
                <button onClick={handleRemoveImage} disabled={imgSaving} className="shrink-0 text-muted hover:text-danger"><X size={14}/></button>
              </div>
            )}

            {/* Selected from library */}
            {pickedImg && pickedImg !== assignments[current.slotKey]?.mediaId && (
              <div className="flex items-center gap-3 p-2 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-800">
                <img src={getUploadUrl(pickedImg.imageUrl || pickedImg)} alt=""
                  className="w-16 h-12 object-cover rounded-lg shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-ink dark:text-gray-100">New image selected</p>
                </div>
                <button onClick={() => setPickedImg(null)} className="text-muted hover:text-danger"><X size={14}/></button>
              </div>
            )}

            {/* Upload new */}
            <Field label="Upload New Image (optional)">
              {uploadPrev ? (
                <div className="relative inline-block">
                  <img src={uploadPrev} alt="Preview" className="h-20 object-cover rounded-lg border border-line" />
                  <button onClick={() => { setUploadFile(null); setUploadPrev(''); if (uploadRef.current) uploadRef.current.value = ''; }}
                    className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-danger text-white flex items-center justify-center">
                    <X size={8}/>
                  </button>
                </div>
              ) : (
                <button type="button" onClick={() => uploadRef.current?.click()}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl border border-dashed border-line dark:border-gray-700 text-xs text-muted hover:border-navy hover:text-navy transition-colors">
                  <Upload size={12}/> Choose image to upload
                </button>
              )}
              <input ref={uploadRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden"
                onChange={e => { const f = e.target.files?.[0]; if (f) { setUploadFile(f); setUploadPrev(URL.createObjectURL(f)); setPickedImg(null); } }} />
            </Field>

            {/* Object position */}
            <Field label="Image Position">
              <div className="flex gap-2 flex-wrap mb-2">
                {OBJ_POSITIONS.map(p => (
                  <button key={p} type="button" onClick={() => setObjPos(p)}
                    className={`px-2 py-1 rounded-lg text-[11px] border transition-colors ${objPos === p ? 'bg-navy text-white border-navy' : 'border-line dark:border-gray-700 text-muted hover:border-navy'}`}>
                    {p}
                  </button>
                ))}
              </div>
            </Field>

            {/* Media Library picker */}
            <Field label={`Select from Media Library (${filteredImages.length} images)`}>
              <input value={imgSearch} onChange={e => setImgSearch(e.target.value)} placeholder="Search by caption, category…"
                className="w-full px-3 py-2 text-xs rounded-xl border border-line dark:border-gray-700 bg-white dark:bg-gray-800 text-ink dark:text-gray-100 mb-2 focus:outline-none focus:ring-2 focus:ring-navy/30" />
              <div className="grid grid-cols-4 gap-2 max-h-48 overflow-y-auto pr-1">
                {filteredImages.map(img => (
                  <button key={img._id} type="button" onClick={() => { setPickedImg(img); setUploadFile(null); setUploadPrev(''); }}
                    className={`relative group rounded-lg overflow-hidden border-2 transition-all ${(pickedImg?._id || pickedImg) === img._id ? 'border-navy' : 'border-transparent hover:border-navy/40'}`}>
                    <img src={getUploadUrl(img.imageUrl)} alt={img.altText || img.caption} className="w-full aspect-video object-cover" />
                    {(pickedImg?._id || pickedImg) === img._id && (
                      <div className="absolute inset-0 bg-navy/20 flex items-center justify-center">
                        <span className="w-4 h-4 rounded-full bg-navy text-white text-[9px] flex items-center justify-center font-bold">✓</span>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </Field>

            {/* Actions */}
            <div className="flex gap-2 pt-2 border-t border-line dark:border-gray-700">
              <button onClick={() => setModal(false)} className="flex-1 py-2 rounded-xl border border-line text-xs">Cancel</button>
              <button onClick={handleSave} disabled={saving}
                className="flex-1 py-2 rounded-xl bg-navy text-white text-xs font-medium hover:bg-navy-2 disabled:opacity-50">
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
