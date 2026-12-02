export default function Navbar({ activePage, onNavigate, onQuickAdd }) {
  const isList = activePage === 'list';

  return (
    <header className="bg-gradient-to-r from-light-primary to-light-primary-container text-light-on-primary shadow-md">
      <div className="max-w-7xl mx-auto px-6 lg:px-page-margin py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigate('list')}
            className="flex items-center gap-3.5 text-left"
          >
            <div className="w-10 h-10 rounded-lg bg-light-surface-container-lowest text-light-primary flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                school
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-title-md text-light-on-primary">
                SIAKAD Siswa
              </span>
              <span className="font-label text-label-sm text-light-on-primary/80">
                SMA Negeri 3 Nusantara
              </span>
            </div>
          </button>

          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-1 pl-4 border-l border-light-on-primary/20"
          >
            <button
              type="button"
              onClick={() => onNavigate('list')}
              className={`px-3.5 py-2 rounded-lg font-label text-label-lg transition-colors duration-100 ease-out ${
                isList
                  ? 'bg-light-on-primary/15 text-light-on-primary'
                  : 'text-light-on-primary/80 hover:bg-light-on-primary/10 hover:text-light-on-primary'
              }`}
            >
              Daftar Siswa
            </button>
            <button
              type="button"
              onClick={() => onNavigate('add')}
              className={`px-3.5 py-2 rounded-lg font-label text-label-lg transition-colors duration-100 ease-out ${
                activePage === 'add'
                  ? 'bg-light-on-primary/15 text-light-on-primary'
                  : 'text-light-on-primary/80 hover:bg-light-on-primary/10 hover:text-light-on-primary'
              }`}
            >
              Tambah Siswa
            </button>
          </nav>
        </div>

        {isList ? (
          <button
            type="button"
            onClick={onQuickAdd}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-light-surface-container-lowest text-light-primary font-label text-label-lg shadow-sm transition-colors duration-100 ease-out hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              add
            </span>
            <span>Tambah Siswa</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('list')}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-light-surface-container-lowest text-light-primary font-label text-label-lg shadow-sm transition-colors duration-100 ease-out hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              arrow_back
            </span>
            <span>Kembali ke Daftar Siswa</span>
          </button>
        )}
      </div>
    </header>
  );
}
