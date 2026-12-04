'use client';
import { useState, useMemo } from 'react';
import { useSite } from '@/components/ContentProvider';
import { type Spec, type Tr, type Lang, type Img } from '@/lib/admin-types';
import { Icon } from '@/components/Icon';
import { pendingFiles, addPendingFile } from '@/lib/uploads';
import { createId } from '@/lib/uuid';

const LANGS: Lang[] = ['lv', 'en'];
const e3 = (): Tr => ({ lv: '', en: '' });

interface PathFormProps {
  value: any;
  onChange: (val: any) => void;
  fields: Spec[];
  lang: Lang;
  originalValue?: any;
}

export function PathForm({ value, onChange, fields, lang, originalValue }: PathFormProps) {
  const { toast } = useSite();

  function set(path: string, val: any) {
    if (path.includes('.')) {
      setNested(value, path, val);
    } else {
      onChange({ ...value, [path]: val });
    }
  }

  function setNested(obj: any, path: string, val: any) {
    const keys = path.split('.');
    const root = { ...obj };
    let cur: any = root;
    for (let i = 0; i < keys.length - 1; i++) {
      cur[keys[i]] = { ...cur[keys[i]] };
      cur = cur[keys[i]];
    }
    cur[keys[keys.length - 1]] = val;
    onChange(root);
  }

  function get(obj: any, path: string) {
    return path.split('.').reduce((o: any, k: string) => o?.[k], obj);
  }

  function renderField(field: Spec, basePath: string) {
    const fullPath = basePath ? `${basePath}.${field.k}` : field.k;
    const val = get(value, fullPath);

    switch (field.t) {
      case 'h':
        return <h3 key={fullPath} className="mt-6 mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">{field.label}</h3>;

      case 'text':
        return (
          <div key={fullPath} className="space-y-1">
            <label className="block text-sm font-medium text-slate-700">{field.label}</label>
            <input
              type="text"
              value={val ?? ''}
              onChange={(e) => set(fullPath, e.target.value)}
              placeholder={field.hint}
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-sea focus:ring-2 focus:ring-sea/20"
            />
            {field.hint && <p className="text-xs text-slate-500">{field.hint}</p>}
          </div>
        );

      case 'textarea':
        return (
          <div key={fullPath} className="space-y-1">
            <label className="block text-sm font-medium text-slate-700">{field.label}</label>
            <textarea
              value={val ?? ''}
              onChange={(e) => set(fullPath, e.target.value)}
              rows={3}
              placeholder={field.hint}
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-sea focus:ring-2 focus:ring-sea/20"
            />
            {field.hint && <p className="text-xs text-slate-500">{field.hint}</p>}
          </div>
        );

      case 'num':
        return (
          <div key={fullPath} className="space-y-1">
            <label className="block text-sm font-medium text-slate-700">{field.label}</label>
            <input
              type="number"
              value={val ?? ''}
              onChange={(e) => set(fullPath, e.target.value === '' ? 0 : Number(e.target.value))}
              placeholder={field.hint}
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-sea focus:ring-2 focus:ring-sea/20"
            />
            {field.hint && <p className="text-xs text-slate-500">{field.hint}</p>}
          </div>
        );

      case 'date':
        return (
          <div key={fullPath} className="space-y-1">
            <label className="block text-sm font-medium text-slate-700">{field.label}</label>
            <input
              type="date"
              value={val ?? ''}
              onChange={(e) => set(fullPath, e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-sea focus:ring-2 focus:ring-sea/20"
            />
            {field.hint && <p className="text-xs text-slate-500">{field.hint}</p>}
          </div>
        );

      case 'bool':
        return (
          <div key={fullPath} className="space-y-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={val ?? false}
                onChange={(e) => set(fullPath, e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-sea focus:ring-sea"
              />
              <span className="text-sm font-medium text-slate-700">{field.label}</span>
            </label>
          </div>
        );

      case 'color':
        return (
          <div key={fullPath} className="space-y-1">
            <label className="block text-sm font-medium text-slate-700">{field.label}</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={val ?? '#000000'}
                onChange={(e) => set(fullPath, e.target.value)}
                className="h-10 w-10 rounded-xl border border-slate-300 cursor-pointer"
              />
              <input
                type="text"
                value={val ?? '#000000'}
                onChange={(e) => set(fullPath, e.target.value)}
                className="flex-1 rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-sea focus:ring-2 focus:ring-sea/20 font-mono"
              />
            </div>
          </div>
        );

      case 'tr':
      case 'tra':
        return (
          <div key={fullPath} className="space-y-1">
            <label className="block text-sm font-medium text-slate-700">{field.label}</label>
            <div className="flex rounded-xl bg-slate-100 p-1 mb-2">
              {LANGS.map((l) => (
                <button
                  key={l}
                  onClick={() => {}} // handled by parent state
                  className={`rounded-lg px-4 py-1.5 text-xs font-bold uppercase transition cursor-pointer ${
                    l === lang ? 'bg-white text-sea shadow' : 'text-slate-500'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
            {field.t === 'tra' ? (
              <textarea
                value={(val as Tr)?.[lang] ?? ''}
                onChange={(e) => set(fullPath, { ...(val as Tr), [lang]: e.target.value })}
                rows={3}
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-sea focus:ring-2 focus:ring-sea/20"
                placeholder={field.hint}
              />
            ) : (
              <input
                type="text"
                value={(val as Tr)?.[lang] ?? ''}
                onChange={(e) => set(fullPath, { ...(val as Tr), [lang]: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-sea focus:ring-2 focus:ring-sea/20"
                placeholder={field.hint}
              />
            )}
            {field.hint && <p className="text-xs text-slate-500">{field.hint}</p>}
          </div>
        );

      case 'select':
        return (
          <div key={fullPath} className="space-y-1">
            <label className="block text-sm font-medium text-slate-700">{field.label}</label>
            <select
              value={val ?? ''}
              onChange={(e) => set(fullPath, e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-sea focus:ring-2 focus:ring-sea/20"
            >
              {field.opts?.map((o) => (
                <option key={o.v} value={o.v}>{o.l}</option>
              ))}
            </select>
            {field.hint && <p className="text-xs text-slate-500">{field.hint}</p>}
          </div>
        );

      case 'multi':
        return (
          <div key={fullPath} className="space-y-1">
            <label className="block text-sm font-medium text-slate-700">{field.label}</label>
            <div className="flex flex-wrap gap-2">
              {field.opts?.map((o) => (
                <label key={o.v} className="flex items-center gap-2 rounded-xl border border-slate-300 px-3 py-2 cursor-pointer hover:bg-slate-50 transition">
                  <input
                    type="checkbox"
                    checked={(val as string[])?.includes(o.v) ?? false}
                    onChange={(e) => {
                      const arr = (val as string[]) || [];
                      set(fullPath, e.target.checked ? [...arr, o.v] : arr.filter((x) => x !== o.v));
                    }}
                    className="h-4 w-4 rounded border-slate-300 text-sea focus:ring-sea"
                  />
                  <span className="text-sm">{o.l}</span>
                </label>
              ))}
            </div>
            {field.hint && <p className="text-xs text-slate-500">{field.hint}</p>}
          </div>
        );

      case 'image': {
        const img = val as Img | undefined;
        const blobUrl = img?.url?.startsWith('blob:') ? img.url : '';
        const file = blobUrl ? pendingFiles.get(blobUrl) : undefined;
        const [preview, setPreview] = useState<string | null>(img?.url || null);

        return (
          <div key={fullPath} className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">{field.label}</label>
            <div className="relative aspect-square w-40 rounded-xl border-2 border-dashed border-slate-300 overflow-hidden bg-slate-50">
              {preview ? (
                <img src={preview} alt="" className="size-full object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center text-slate-400">
                  <Icon name="camera" size={24} />
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                className="absolute inset-0 opacity-0 cursor-pointer"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) {
                    const newBlobUrl = URL.createObjectURL(f);
                    const newImg: Img = { id: img?.id || createId(), url: newBlobUrl, file: { name: f.name, size: f.size, type: f.type } };
                    addPendingFile(newBlobUrl, f);
                    set(fullPath, newImg);
                    setPreview(newBlobUrl);
                    toast('Attēls pievienots (tiks augšupielādēts saglabājot)', 'info');
                  }
                }}
              />
            </div>
            {field.hint && <p className="text-xs text-slate-500">{field.hint}</p>}
          </div>
        );
      }

      case 'images': {
        const imgs = (val as Img[]) || [];
        return (
          <div key={fullPath} className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">{field.label}</label>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {imgs.map((img, i) => {
                const blobUrl = img.url.startsWith('blob:') ? img.url : '';
                const file = blobUrl ? pendingFiles.get(blobUrl) : undefined;
                return (
                  <div key={img.id} className="relative flex-shrink-0 w-32 aspect-square rounded-xl border-2 border-slate-200 overflow-hidden bg-slate-50">
                    <img src={img.url} alt="" className="size-full object-cover" />
                    <button
                      type="button"
                      onClick={() => {
                        const arr = [...imgs];
                        arr.splice(i, 1);
                        set(fullPath, arr);
                      }}
                      className="absolute top-1 right-1 h-6 w-6 rounded-full bg-red-500 text-white text-xs"
                    >
                      <Icon name="x" size={12} />
                    </button>
                    {file && <span className="absolute bottom-1 left-1 text-[10px] bg-black/50 text-white px-1 rounded">Jauns</span>}
                  </div>
                );
              })}
              <label className="flex flex-shrink-0 w-32 items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 cursor-pointer hover:border-sea transition">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => {
                    const files = Array.from(e.target.files || []);
                    const newImgs = files.map((f) => {
                      const newBlobUrl = URL.createObjectURL(f);
                      const newImg: Img = { id: createId(), url: newBlobUrl, file: { name: f.name, size: f.size, type: f.type } };
                      addPendingFile(newBlobUrl, f);
                      return newImg;
                    });
                    set(fullPath, [...imgs, ...newImgs]);
                    toast(`${files.length} attēli pievienoti (tiks augšupielādēti saglabājot)`, 'info');
                  }}
                />
                <Icon name="plus" size={24} className="text-slate-400" />
              </label>
            </div>
            {field.hint && <p className="text-xs text-slate-500">{field.hint}</p>}
          </div>
        );
      }

      case 'list': {
        const items = (val as any[]) || [];
        const make = field.make || (() => ({}));
        const itemFields = field.fields || [];
        const itemTitle = field.title || ((x: any) => JSON.stringify(x));

        return (
          <div key={fullPath} className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-medium text-slate-700">{field.label}</label>
              <button
                type="button"
                onClick={() => {
                  const newItem = make();
                  set(fullPath, [...items, newItem]);
                }}
                className="rounded-xl bg-sea px-4 py-2 text-sm font-bold text-white hover:bg-sea/90 transition"
              >
                <Icon name="plus" size={16} className="mr-1" /> Pievienot
              </button>
            </div>
            {items.map((item: any, i: number) => (
              <div key={item._id || item.id || i} className="rounded-xl border border-slate-200 p-4 bg-slate-50">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-medium text-slate-700">{itemTitle(item)}</span>
                  <div className="flex items-center gap-1">
                    {i > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          const arr = [...items];
                          [arr[i], arr[i - 1]] = [arr[i - 1], arr[i]];
                          set(fullPath, arr);
                        }}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200"
                        title="Pārvietot augšup"
                      >
                        <Icon name="chevron-up" size={16} />
                      </button>
                    )}
                    {i < items.length - 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          const arr = [...items];
                          [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
                          set(fullPath, arr);
                        }}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200"
                        title="Pārvietot lejup"
                      >
                        <Icon name="chevron-down" size={16} />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm('Dzēst šo elementu?')) {
                          const arr = items.filter((_: any, idx: number) => idx !== i);
                          set(fullPath, arr);
                        }
                      }}
                      className="rounded-lg p-1.5 text-red-500 hover:bg-red-50"
                    >
                      <Icon name="trash" size={16} />
                    </button>
                  </div>
                </div>
                {itemFields.map((f) => renderField(f, `${fullPath}.${i}.${f.k}`))}
              </div>
            ))}
          </div>
        );
      }

      case 'obj': {
        const obj = val || {};
        const objFields = field.fields || [];
        return (
          <div key={fullPath} className="space-y-3 rounded-xl border border-slate-200 p-4 bg-slate-50">
            {objFields.map((f) => renderField(f, `${fullPath}.${f.k}`))}
          </div>
        );
      }

      default:
        return null;
    }
  }

  return <div className="space-y-4">{fields.map((f) => renderField(f, ''))}</div>;
}