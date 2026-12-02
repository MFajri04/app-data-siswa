import { useMemo, useState } from 'react';
import {
  formatTanggal,
  getInitials,
  jurusanBadgeClass,
} from '../utils/studentHelpers';

export default function StudentListPage({
  siswaList,
  totalAllCount,
  jurusanCounts,
  jurusanOptions,
  loading,
  search,
  filterJurusan,
  toastMessage,
  errorMessage,
  onSearchChange,
  onFilterJurusanChange,
  onEditPage,
  onDelete,
}) {
  const [confirmingKode, setConfirmingKode] = useState(null);

  const isFiltered = Boolean(search.trim() || filterJurusan);

  const summaryEntries = useMemo(() => {
    const entries = Object.entries(jurusanCounts);
    if (entries.length === 0) {
      return [
        ['IPA', 0],
        ['IPS', 0],
        ['Bahasa', 0],
      ];
    }
    return entries;
  }, [jurusanCounts]);

  const handleConfirmDelete = async (kode) => {
    await onDelete(kode);
    setConfirmingKode(null);
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-6 lg:px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
      {/* Header Editorial */}
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h1 className="font-headline text-display-lg text-light-on-surface text-balance">
            Daftar Data Siswa
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Kelola biodata induk siswa aktif, pencarian cepat, serta pembaruan jurusan secara terpusat.
          </p>
        </div>

        {toastMessage && (
          <span
            role="status"
            aria-live="polite"
            className="px-4 py-2 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-sm shadow-sm"
          >
            {toastMessage}
          </span>
        )}
      </section>

      {errorMessage && (
        <div className="rounded-xl border border-light-error bg-light-error-container px-5 py-3.5 font-label text-label-md text-light-on-error-container shadow-sm">
          {errorMessage}
        </div>
      )}

      {/* Kartu Ringkasan Elegan */}
      <section aria-label="Ringkasan data siswa" className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm flex items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant">
              Total Siswa Terdaftar
            </span>
            <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              {totalAllCount} Siswa
            </span>
          </div>
          <div className="w-11 h-11 rounded-xl bg-light-surface-container text-light-primary border border-light-outline-variant flex items-center justify-center">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              groups
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm flex items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant">
              Sebaran Jurusan
            </span>
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              {summaryEntries.map(([jurusan, count]) => (
                <span
                  key={jurusan}
                  className={`px-2.5 py-0.5 rounded-full border font-label text-label-sm tabular-nums ${jurusanBadgeClass(jurusan)}`}
                >
                  {jurusan}: {count}
                </span>
              ))}
            </div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-light-secondary-container/35 text-light-on-secondary-container border border-light-outline-variant flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              menu_book
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm flex items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant">
              Tahun Ajaran Aktif
            </span>
            <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              2026 / 2027
            </span>
          </div>
          <div className="w-11 h-11 rounded-xl bg-light-surface-container-high text-light-tertiary border border-light-outline-variant flex items-center justify-center">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              calendar_month
            </span>
          </div>
        </div>
      </section>

      {/* Kartu Terpadu: Bilah Pencarian + Tabel Data Siswa */}
      <section
        aria-label="Tabel daftar siswa"
        className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest shadow-md overflow-hidden"
      >
        {/* Bilah Pencarian & Filter Jurusan */}
        <div className="px-6 py-4 bg-light-surface-container-low border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
          <div className="relative flex-1 min-w-64 max-w-md flex items-center">
            <span
              aria-hidden="true"
              className="material-symbols-outlined absolute left-3.5 text-light-outline text-body-lg"
            >
              search
            </span>
            <input
              type="search"
              placeholder="Cari kode, nama, atau alamat siswa..."
              aria-label="Cari siswa"
              value={search}
              onChange={(e) => {
                setConfirmingKode(null);
                onSearchChange(e.target.value);
              }}
              className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-4 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <label
                htmlFor="filter-jurusan"
                className="font-label text-label-sm text-light-on-surface-variant"
              >
                Jurusan:
              </label>
              <select
                id="filter-jurusan"
                aria-label="Filter jurusan siswa"
                value={filterJurusan}
                onChange={(e) => {
                  setConfirmingKode(null);
                  onFilterJurusanChange(e.target.value);
                }}
                className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              >
                <option value="">Semua Jurusan</option>
                {jurusanOptions.map((jurusan) => (
                  <option key={jurusan} value={jurusan}>
                    {jurusan}
                  </option>
                ))}
              </select>
            </div>

            <span className="px-3.5 py-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm text-light-on-surface tabular-nums">
              {isFiltered
                ? `Menampilkan ${siswaList.length} dari ${totalAllCount} siswa`
                : `Total: ${totalAllCount} siswa`}
            </span>
          </div>
        </div>

        {/* Tabel Standar */}
        <div className="w-full overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead className="bg-light-surface-container-lowest border-b border-light-outline-variant">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-3.5 font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant"
                >
                  Kode Siswa
                </th>
                <th
                  scope="col"
                  className="px-6 py-3.5 font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant"
                >
                  Nama Siswa
                </th>
                <th
                  scope="col"
                  className="px-6 py-3.5 font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant"
                >
                  Alamat Siswa
                </th>
                <th
                  scope="col"
                  className="px-6 py-3.5 font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant"
                >
                  Tgl Siswa
                </th>
                <th
                  scope="col"
                  className="px-6 py-3.5 font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant"
                >
                  Jurusan Siswa
                </th>
                <th
                  scope="col"
                  className="px-6 py-3.5 text-right font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant"
                >
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {loading ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-12 text-center font-body text-body-md text-light-on-surface-variant"
                  >
                    Memuat data siswa...
                  </td>
                </tr>
              ) : siswaList.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-12 text-center font-body text-body-md text-light-on-surface-variant"
                  >
                    {totalAllCount === 0
                      ? 'Belum ada data siswa. Klik tombol Tambah Siswa untuk mulai mengisi.'
                      : 'Tidak ada data siswa yang cocok dengan pencarian.'}
                  </td>
                </tr>
              ) : (
                siswaList.map((s) => {
                  const isConfirming = confirmingKode === s.kode_siswa;

                  return (
                    <tr
                      key={s.kode_siswa}
                      className="transition-colors duration-100 ease-out hover:bg-light-surface-container-low"
                    >
                      <td className="px-6 py-4 font-mono text-mono-md text-light-primary tabular-nums whitespace-nowrap">
                        {s.kode_siswa}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-full bg-light-surface-container text-light-primary border border-light-outline-variant font-label text-label-sm flex items-center justify-center shrink-0">
                            {getInitials(s.nama_siswa)}
                          </span>
                          <span className="font-label text-label-lg text-light-on-surface">
                            {s.nama_siswa}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-body text-body-md text-light-on-surface-variant max-w-xs">
                        {s.alamat_siswa}
                      </td>
                      <td className="px-6 py-4 font-mono text-mono-md text-light-on-surface tabular-nums whitespace-nowrap">
                        {formatTanggal(s.tgl_siswa)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-3 py-0.5 rounded-full border font-label text-label-sm ${jurusanBadgeClass(s.jurusan_siswa)}`}
                        >
                          {s.jurusan_siswa}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        {isConfirming ? (
                          <div className="inline-flex items-center justify-end gap-2">
                            <span className="font-label text-label-sm text-light-error">
                              Yakin hapus?
                            </span>
                            <button
                              type="button"
                              onClick={() => handleConfirmDelete(s.kode_siswa)}
                              className="inline-flex items-center px-2.5 py-1 rounded-lg bg-light-error text-light-on-error font-label text-label-sm hover:opacity-90"
                            >
                              Ya, Hapus
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmingKode(null)}
                              className="inline-flex items-center px-2.5 py-1 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-sm hover:bg-light-surface-container-low"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <div className="inline-flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => onEditPage(s)}
                              aria-label={`Edit ${s.nama_siswa}`}
                              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant transition-colors duration-100 ease-out hover:bg-light-surface-container-low hover:text-light-primary"
                            >
                              <span className="material-symbols-outlined text-body-md">edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmingKode(s.kode_siswa)}
                              aria-label={`Hapus ${s.nama_siswa}`}
                              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant transition-colors duration-100 ease-out hover:bg-light-error-container hover:text-light-error hover:border-light-error"
                            >
                              <span className="material-symbols-outlined text-body-md">delete</span>
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
