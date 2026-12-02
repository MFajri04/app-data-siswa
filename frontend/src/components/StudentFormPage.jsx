import { useEffect, useState } from 'react';
import { getInitials, jurusanBadgeClass } from '../utils/studentHelpers';

const EMPTY_FORM = {
  kode_siswa: '',
  nama_siswa: '',
  alamat_siswa: '',
  tgl_siswa: '',
  jurusan_siswa: '',
};

export default function StudentFormPage({
  mode,
  student,
  jurusanOptions,
  suggestedKode,
  submitting,
  onSubmit,
  onNavigateList,
}) {
  const isEdit = mode === 'edit';
  const [form, setForm] = useState(EMPTY_FORM);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    setSuccessMessage('');
    setErrorMessage('');

    if (isEdit && student) {
      setForm({
        kode_siswa: student.kode_siswa || '',
        nama_siswa: student.nama_siswa || '',
        alamat_siswa: student.alamat_siswa || '',
        tgl_siswa: student.tgl_siswa || '',
        jurusan_siswa: student.jurusan_siswa || '',
      });
    } else {
      setForm({
        ...EMPTY_FORM,
        kode_siswa: suggestedKode || '',
      });
    }
  }, [isEdit, student, suggestedKode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleReset = () => {
    setSuccessMessage('');
    setErrorMessage('');
    if (isEdit && student) {
      setForm({
        kode_siswa: student.kode_siswa || '',
        nama_siswa: student.nama_siswa || '',
        alamat_siswa: student.alamat_siswa || '',
        tgl_siswa: student.tgl_siswa || '',
        jurusan_siswa: student.jurusan_siswa || '',
      });
    } else {
      setForm({
        ...EMPTY_FORM,
        kode_siswa: suggestedKode || '',
      });
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage('');
    setErrorMessage('');

    try {
      await onSubmit(form, isEdit);
      if (isEdit) {
        setSuccessMessage(
          `Perubahan data siswa ${form.nama_siswa} (${form.kode_siswa}) berhasil disimpan.`
        );
      } else {
        setSuccessMessage(
          `Data siswa ${form.nama_siswa} (${form.kode_siswa}) berhasil disimpan.`
        );
      }
    } catch (err) {
      setErrorMessage(err.message || 'Gagal menyimpan data siswa');
    }
  };

  const handleInputAnother = () => {
    setSuccessMessage('');
    setErrorMessage('');
    setForm({
      ...EMPTY_FORM,
      kode_siswa: suggestedKode || '',
    });
  };

  return (
    <main className="flex-1 max-w-3xl w-full mx-auto px-6 lg:px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
      {/* Header Editorial */}
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h1 className="font-headline text-display-lg text-light-on-surface text-balance">
            {isEdit ? 'Edit Data Siswa' : 'Form Tambah Siswa'}
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            {isEdit
              ? 'Perbarui informasi biodata atau jurusan siswa yang dipilih, lalu simpan perubahan ke basis data.'
              : 'Lengkapi lima data induk siswa di bawah ini untuk menambahkan catatan baru ke sistem akademik.'}
          </p>
        </div>

        {isEdit && form.kode_siswa && (
          <span className="px-3.5 py-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest font-mono text-mono-md text-light-primary shadow-sm">
            {form.kode_siswa}
          </span>
        )}
      </section>

      {/* Notifikasi Sukses */}
      {successMessage && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-light-tertiary bg-light-tertiary text-light-on-tertiary px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-sm"
        >
          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              check_circle
            </span>
            <span className="font-label text-label-lg">{successMessage}</span>
          </div>

          {isEdit ? (
            <button
              type="button"
              onClick={onNavigateList}
              className="px-3.5 py-1.5 rounded-lg border border-light-on-tertiary font-label text-label-sm hover:opacity-90"
            >
              Lihat Daftar Siswa
            </button>
          ) : (
            <button
              type="button"
              onClick={handleInputAnother}
              className="px-3.5 py-1.5 rounded-lg border border-light-on-tertiary font-label text-label-sm hover:opacity-90"
            >
              Input Siswa Lain
            </button>
          )}
        </div>
      )}

      {/* Notifikasi Error */}
      {errorMessage && (
        <div className="rounded-xl border border-light-error bg-light-error-container px-5 py-3.5 font-label text-label-md text-light-on-error-container shadow-sm">
          {errorMessage}
        </div>
      )}

      {/* Kartu Formulir Elegan */}
      <section
        aria-label={isEdit ? 'Formulir edit data siswa' : 'Formulir tambah data siswa'}
        className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest shadow-md overflow-hidden"
      >
        {isEdit ? (
          <div className="px-6 lg:px-8 py-4 bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-light-surface-container text-light-primary border border-light-outline-variant font-label text-label-sm flex items-center justify-center">
                {getInitials(form.nama_siswa)}
              </span>
              <div className="flex flex-col">
                <h2 className="font-headline text-title-md text-light-on-surface">
                  {form.nama_siswa || 'Data Siswa'}
                </h2>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Pembaruan biodata siswa aktif
                </span>
              </div>
            </div>
            {form.jurusan_siswa && (
              <span
                className={`px-3 py-0.5 rounded-full border font-label text-label-sm ${jurusanBadgeClass(form.jurusan_siswa)}`}
              >
                {form.jurusan_siswa}
              </span>
            )}
          </div>
        ) : (
          <div className="px-6 lg:px-8 py-4 bg-light-surface-container-low border-b border-light-outline-variant flex items-center gap-3">
            <span className="w-9 h-9 rounded-lg bg-light-surface-container text-light-primary border border-light-outline-variant flex items-center justify-center">
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                person_add
              </span>
            </span>
            <div className="flex flex-col">
              <h2 className="font-headline text-title-md text-light-on-surface">
                Identitas &amp; Biodata Siswa
              </h2>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Pastikan kode siswa unik dan belum terdaftar sebelumnya
              </span>
            </div>
          </div>
        )}

        <form onSubmit={handleFormSubmit} className="flex flex-col">
          <div className="p-6 lg:p-8 flex flex-col gap-6">
            {/* Baris 1: Kode Siswa & Tgl Siswa */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-light-on-surface">Kode Siswa</span>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined absolute left-3.5 text-light-outline text-body-lg"
                  >
                    badge
                  </span>
                  <input
                    name="kode_siswa"
                    type="text"
                    required
                    disabled={isEdit}
                    placeholder="SIS-2026-008"
                    value={form.kode_siswa}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-3.5 py-2.5 font-mono text-mono-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none disabled:bg-light-surface-container-low disabled:text-light-on-surface-variant disabled:cursor-not-allowed"
                  />
                </div>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {isEdit ? 'Kode induk siswa terdaftar' : 'Format unik: SIS-TAHUN-NOMOR'}
                </span>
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
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Tanggal lahir sesuai akta kelahiran
                </span>
              </label>
            </div>

            {/* Baris 2: Nama Siswa & Jurusan Siswa */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <label className="md:col-span-2 flex flex-col gap-1.5">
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
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Nama lengkap tanpa singkatan
                </span>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-light-on-surface">
                  Jurusan Siswa
                </span>
                <input
                  name="jurusan_siswa"
                  type="text"
                  list="form-jurusan-options"
                  required
                  placeholder="Pilih jurusan..."
                  value={form.jurusan_siswa}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
                <datalist id="form-jurusan-options">
                  {jurusanOptions.map((jurusan) => (
                    <option key={jurusan} value={jurusan} />
                  ))}
                </datalist>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Program peminatan aktif
                </span>
              </label>
            </div>

            {/* Baris 3: Alamat Siswa */}
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">Alamat Siswa</span>
              <textarea
                name="alamat_siswa"
                rows={3}
                required
                placeholder="Contoh: Jl. Diponegoro No. 42, Kec. Coblong, Kota Bandung"
                value={form.alamat_siswa}
                onChange={handleChange}
                className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Alamat domisili siswa saat ini (jalan, nomor, dan kota)
              </span>
            </label>
          </div>

          {/* Footer Aksi Formulir */}
          <footer className="px-6 lg:px-8 py-4 border-t border-light-outline-variant bg-light-surface-container-low flex flex-wrap items-center justify-between gap-4">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              {isEdit
                ? 'Pastikan data yang diubah sudah benar sebelum disimpan.'
                : 'Semua kolom wajib diisi sebelum menyimpan.'}
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg transition-colors duration-100 ease-out hover:bg-light-surface-container"
              >
                {isEdit ? 'Batalkan Perubahan' : 'Kosongkan'}
              </button>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm transition-colors duration-100 ease-out hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary disabled:opacity-60"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  save
                </span>
                <span>
                  {submitting
                    ? 'Menyimpan...'
                    : isEdit
                      ? 'Perbarui Data Siswa'
                      : 'Simpan Data Siswa'}
                </span>
              </button>
            </div>
          </footer>
        </form>
      </section>
    </main>
  );
}
