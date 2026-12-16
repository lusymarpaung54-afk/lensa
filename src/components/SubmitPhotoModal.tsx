import { ChangeEvent, FormEvent, useState } from 'react';
import { Upload, X } from 'lucide-react';
import {
  PhotoCategory,
  PhotoSubmissionInput,
  SubmissionErrors,
} from '../types/exhibition';
import { validateSubmission } from '../utils/exhibitionLogic';

interface SubmitPhotoModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (input: PhotoSubmissionInput) => void;
}

const CATEGORIES: Exclude<PhotoCategory, 'Semua'>[] = [
  'Jalanan',
  'Arsitektur',
  'Potret',
  'Monokrom',
  'Alam',
  'Benda Mati',
];

const INITIAL_FORM: PhotoSubmissionInput = {
  title: '',
  photographerName: '',
  photographerHandle: '',
  location: '',
  category: 'Jalanan',
  camera: '',
  lens: '',
  aperture: '',
  shutter: '',
  iso: '',
  caption: '',
  imageUrl: '',
};

export function SubmitPhotoModal({
  open,
  onClose,
  onSubmit,
}: SubmitPhotoModalProps) {
  const [form, setForm] = useState<PhotoSubmissionInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<SubmissionErrors>({});

  if (!open) return null;

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, imageUrl: reader.result as string }));
        setErrors((prev) => ({ ...prev, imageUrl: undefined }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateSubmission(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    onSubmit(form);
    setForm(INITIAL_FORM);
    setErrors({});
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Kirim karya foto ke pameran"
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-neutral-200">
        <div className="sticky top-0 bg-white z-10 flex items-center justify-between px-6 py-4 border-b border-neutral-200">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-neutral-950">
              Kirim Karya ke Pameran
            </h2>
            <p className="text-xs text-neutral-500">
              Bagikan fotografi pilihan beserta catatan kuratorial dan data EXIF
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup formulir"
            className="w-9 h-9 rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-700 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5" noValidate>
          {/* Image Upload */}
          <div>
            <label
              htmlFor="photo-file-input"
              className="block text-sm font-medium text-neutral-900 mb-2"
            >
              Berkas Foto *
            </label>
            <div className="border border-dashed border-neutral-300 rounded-xl p-4 bg-neutral-50">
              {form.imageUrl ? (
                <div className="space-y-3">
                  <div className="aspect-[16/9] rounded-lg overflow-hidden bg-neutral-200">
                    <img
                      src={form.imageUrl}
                      alt="Pratinjau karya unggahan"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-neutral-600">
                      Foto siap dipamerkan
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({ ...prev, imageUrl: '' }))
                      }
                      className="text-xs font-medium text-[#C83E2B] hover:underline cursor-pointer"
                    >
                      Ganti foto
                    </button>
                  </div>
                </div>
              ) : (
                <label
                  htmlFor="photo-file-input"
                  className="flex flex-col items-center justify-center py-6 cursor-pointer text-center"
                >
                  <Upload className="w-6 h-6 text-neutral-400 mb-2" />
                  <span className="text-sm font-medium text-neutral-800">
                    Pilih berkas foto (JPG, PNG, WebP)
                  </span>
                  <span className="text-xs text-neutral-500 mt-1">
                    Rekomendasi resolusi tinggi agar tampil tajam di galeri
                  </span>
                </label>
              )}
              <input
                id="photo-file-input"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
              />
            </div>
            {errors.imageUrl && (
              <p className="text-xs text-[#C83E2B] mt-1.5" role="alert">
                {errors.imageUrl}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="submit-title"
                className="block text-sm font-medium text-neutral-900 mb-1"
              >
                Judul Karya *
              </label>
              <input
                id="submit-title"
                type="text"
                value={form.title}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, title: e.target.value }))
                }
                placeholder="Misal: Senja di Pelabuhan Sunda Kelapa"
                className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950"
              />
              {errors.title && (
                <p className="text-xs text-[#C83E2B] mt-1" role="alert">
                  {errors.title}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="submit-category"
                className="block text-sm font-medium text-neutral-900 mb-1"
              >
                Kategori Pameran
              </label>
              <select
                id="submit-category"
                value={form.category}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    category: e.target.value as Exclude<PhotoCategory, 'Semua'>,
                  }))
                }
                className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg bg-white focus:outline-none focus:border-neutral-950"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="submit-photographer"
                className="block text-sm font-medium text-neutral-900 mb-1"
              >
                Nama Fotografer *
              </label>
              <input
                id="submit-photographer"
                type="text"
                value={form.photographerName}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    photographerName: e.target.value,
                  }))
                }
                placeholder="Nama lengkap"
                className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950"
              />
              {errors.photographerName && (
                <p className="text-xs text-[#C83E2B] mt-1" role="alert">
                  {errors.photographerName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="submit-handle"
                className="block text-sm font-medium text-neutral-900 mb-1"
              >
                Username (@handle) *
              </label>
              <input
                id="submit-handle"
                type="text"
                value={form.photographerHandle}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    photographerHandle: e.target.value,
                  }))
                }
                placeholder="nama.foto"
                className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950"
              />
              {errors.photographerHandle && (
                <p className="text-xs text-[#C83E2B] mt-1" role="alert">
                  {errors.photographerHandle}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="submit-location"
                className="block text-sm font-medium text-neutral-900 mb-1"
              >
                Lokasi *
              </label>
              <input
                id="submit-location"
                type="text"
                value={form.location}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, location: e.target.value }))
                }
                placeholder="Kota / Daerah"
                className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950"
              />
              {errors.location && (
                <p className="text-xs text-[#C83E2B] mt-1" role="alert">
                  {errors.location}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="submit-caption"
              className="block text-sm font-medium text-neutral-900 mb-1"
            >
              Catatan Kuratorial / Cerita Foto *
            </label>
            <textarea
              id="submit-caption"
              rows={3}
              value={form.caption}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, caption: e.target.value }))
              }
              placeholder="Ceritakan konteks cahaya, momen, atau kisah di balik foto ini..."
              className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950"
            />
            {errors.caption && (
              <p className="text-xs text-[#C83E2B] mt-1" role="alert">
                {errors.caption}
              </p>
            )}
          </div>

          {/* Optional EXIF fields */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-neutral-100">
            <div>
              <label
                htmlFor="submit-camera"
                className="block text-xs font-medium text-neutral-600 mb-1"
              >
                Kamera
              </label>
              <input
                id="submit-camera"
                type="text"
                value={form.camera}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, camera: e.target.value }))
                }
                placeholder="Fujifilm X-T5"
                className="w-full px-2.5 py-1.5 text-xs font-mono border border-neutral-300 rounded-lg"
              />
            </div>
            <div>
              <label
                htmlFor="submit-lens"
                className="block text-xs font-medium text-neutral-600 mb-1"
              >
                Lensa
              </label>
              <input
                id="submit-lens"
                type="text"
                value={form.lens}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, lens: e.target.value }))
                }
                placeholder="35mm"
                className="w-full px-2.5 py-1.5 text-xs font-mono border border-neutral-300 rounded-lg"
              />
            </div>
            <div>
              <label
                htmlFor="submit-aperture"
                className="block text-xs font-medium text-neutral-600 mb-1"
              >
                Bukaan
              </label>
              <input
                id="submit-aperture"
                type="text"
                value={form.aperture}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, aperture: e.target.value }))
                }
                placeholder="f/2.8"
                className="w-full px-2.5 py-1.5 text-xs font-mono border border-neutral-300 rounded-lg"
              />
            </div>
            <div>
              <label
                htmlFor="submit-iso"
                className="block text-xs font-medium text-neutral-600 mb-1"
              >
                ISO
              </label>
              <input
                id="submit-iso"
                type="text"
                value={form.iso}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, iso: e.target.value }))
                }
                placeholder="200"
                className="w-full px-2.5 py-1.5 text-xs font-mono border border-neutral-300 rounded-lg"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-neutral-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-neutral-600 hover:text-neutral-950 rounded-lg cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-medium bg-neutral-950 text-white hover:bg-[#C83E2B] rounded-lg transition-colors cursor-pointer"
            >
              Publikasikan Karya
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
