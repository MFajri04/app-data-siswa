import { useEffect, useState } from 'react';

const EMPTY_FORM = {
  kode_siswa: '',
  nama_siswa: '',
  alamat_siswa: '',
  tgl_siswa: '',
  jurusan_siswa: '',
};

export default function StudentDrawer({
  isOpen,
  editingStudent,
  jurusanOptions,
  suggestedKode,
  submitting,
  errorMessage,
  onClose,
  onSubmit,
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const isEditing = Boolean(editingStudent);

  useEffect(() => {
    if (!isOpen) return;
    if (editingStudent) {
      setForm({
        kode_siswa: editingStudent.kode_siswa || '',
        nama_siswa: editingStudent.nama_siswa || '',
        alamat_siswa: editingStudent.alamat_siswa || '',
        tgl_siswa: editingStudent.tgl_siswa || '',
        jurusan_siswa: editingStudent.jurusan_siswa || '',
      });
    } else {
      setForm({
        ...EMPTY_FORM,
        kode_siswa: suggestedKode || '',
      });
    }
  }, [isOpen, editingStudent, suggestedKode]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    onSubmit(form, isEditing);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-light-on-surface/35"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-right-title"
    >
      <form
        onSubmit={handleFormSubmit}
        className="flex flex-col h-full w-full max-w-md border-l border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface shadow-xl justify-between"
      >
        <header className="flex items-center justify-between px-6 py-4 border-b border-light-outline-variant bg-light-surface-container-low">
          <h2 id="drawer-right-title" className="font-headline text-headline-md text-light-on-surface">
            {isEditing ? 'Edit Data Siswa' : 'Tambah Data Siswa'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant transition-colors duration-100 ease-out hover:bg-light-surface-container hover:text-light-primary"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-5">
          {errorMessage && (
            <div className="rounded-lg border border-light-error bg-light-error-container px-3.5 py-2.5 font-label text-label-sm text-light-on-error-container">
              {errorMessage}
            </div>
          )}

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-lg text-light-on-surface">Kode Siswa</span>
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className="material-symbols-outlined absolute left-3 text-light-outline text-body-lg"
              >
                badge
              </span>
              <input
                name="kode_siswa"
                type="text"
                required
                disabled={isEditing}
                placeholder="SIS-2026-008"
                value={form.kode_siswa}
                onChange={handleChange}
                className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-3 py-2.5 font-mono text-mono-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none disabled:bg-light-surface-container-low disabled:text-light-on-surface-variant disabled:cursor-not-allowed"
              />
            </div>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              {isEditing ? 'Kode induk siswa tidak dapat diubah' : 'Format unik: SIS-TAHUN-NOMOR'}
            </span>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-lg text-light-on-surface">Nama Siswa</span>
            <input
              name="nama_siswa"
              type="text"
              required
              placeholder="Contoh: Nadira Putri Kusuma"
              value={form.nama_siswa}
              onChange={handleChange}
              className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-lg text-light-on-surface">Alamat Siswa</span>
            <textarea
              name="alamat_siswa"
              rows={3}
              required
              placeholder="Contoh: Jl. Diponegoro No. 42, Bandung"
              value={form.alamat_siswa}
              onChange={handleChange}
              className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-lg text-light-on-surface">
              Tgl Siswa (Tanggal Lahir)
            </span>
            <input
              name="tgl_siswa"
              type="date"
              required
              value={form.tgl_siswa}
              onChange={handleChange}
              className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-mono text-mono-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-lg text-light-on-surface">Jurusan Siswa</span>
            <input
              name="jurusan_siswa"
              type="text"
              list="drawer-jurusan-options"
              required
              placeholder="Pilih atau ketik jurusan..."
              value={form.jurusan_siswa}
              onChange={handleChange}
              className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
            <datalist id="drawer-jurusan-options">
              {jurusanOptions.map((jurusan) => (
                <option key={jurusan} value={jurusan} />
              ))}
            </datalist>
          </label>
        </div>

        <footer className="flex items-center justify-end gap-3 px-6 py-4 border-t border-light-outline-variant bg-light-surface-container-low">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg transition-colors duration-100 ease-out hover:bg-light-surface-container"
          >
            Batal
          </button>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm transition-colors duration-100 ease-out hover:bg-light-primary-container disabled:opacity-60"
          >
            <span>{submitting ? 'Menyimpan...' : isEditing ? 'Perbarui Data' : 'Simpan Data'}</span>
          </button>
        </footer>
      </form>
    </div>
  );
}
