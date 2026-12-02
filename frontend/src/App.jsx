import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import StudentDrawer from './components/StudentDrawer';
import StudentFormPage from './components/StudentFormPage';
import StudentListPage from './components/StudentListPage';
import {
  createSiswa,
  deleteSiswa,
  fetchSiswa,
  updateSiswa,
} from './services/siswaApi';
import { getJurusanOptions } from './utils/studentHelpers';

export default function App() {
  // Halaman aktif: 'list' | 'add' | 'edit'
  const [activePage, setActivePage] = useState('list');
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Data siswa & filter
  const [allSiswa, setAllSiswa] = useState([]);
  const [siswaList, setSiswaList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterJurusan, setFilterJurusan] = useState('');

  // Slide-over Drawer untuk tambah cepat
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerEditingStudent, setDrawerEditingStudent] = useState(null);
  const [drawerError, setDrawerError] = useState('');

  // Status submit & notifikasi
  const [submitting, setSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [listError, setListError] = useState('');
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 3000);
  }, []);

  // Muat seluruh data untuk ringkasan statistik & daftar jurusan
  const loadSummaryData = useCallback(async () => {
    try {
      const data = await fetchSiswa();
      setAllSiswa(data);
    } catch {
      // Ditangani oleh loadFilteredData
    }
  }, []);

  // Muat data siswa sesuai pencarian & filter jurusan dari backend
  const loadFilteredData = useCallback(async (searchVal, jurusanVal) => {
    setLoading(true);
    setListError('');
    try {
      const data = await fetchSiswa({ search: searchVal, jurusan: jurusanVal });
      setSiswaList(data);
    } catch (err) {
      setListError(err.message || 'Gagal mengambil data siswa dari server.');
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshAll = useCallback(async () => {
    await Promise.all([
      loadSummaryData(),
      loadFilteredData(search, filterJurusan),
    ]);
  }, [loadSummaryData, loadFilteredData, search, filterJurusan]);

  useEffect(() => {
    loadSummaryData();
  }, [loadSummaryData]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadFilteredData(search, filterJurusan);
    }, 220);
    return () => clearTimeout(timer);
  }, [search, filterJurusan, loadFilteredData]);

  // Hitung sebaran jurusan & saran kode berikutnya
  const jurusanCounts = useMemo(() => {
    const counts = {};
    allSiswa.forEach((s) => {
      if (!s.jurusan_siswa) return;
      counts[s.jurusan_siswa] = (counts[s.jurusan_siswa] || 0) + 1;
    });
    return counts;
  }, [allSiswa]);

  const jurusanOptions = useMemo(() => getJurusanOptions(allSiswa), [allSiswa]);

  const suggestedKode = useMemo(() => {
    const nextNum = String(allSiswa.length + 1).padStart(3, '0');
    return `SIS-2026-${nextNum}`;
  }, [allSiswa.length]);

  // Simpan data dari halaman Form atau Drawer
  const handleSaveStudent = async (form, isEdit) => {
    setSubmitting(true);
    try {
      if (isEdit) {
        await updateSiswa(form.kode_siswa, {
          nama_siswa: form.nama_siswa,
          alamat_siswa: form.alamat_siswa,
          tgl_siswa: form.tgl_siswa,
          jurusan_siswa: form.jurusan_siswa,
        });
        showToast('Data siswa diperbarui');
      } else {
        await createSiswa(form);
        showToast('Data siswa berhasil ditambahkan');
      }
      await refreshAll();
    } finally {
      setSubmitting(false);
    }
  };

  const handleDrawerSubmit = async (form, isEdit) => {
    setDrawerError('');
    try {
      await handleSaveStudent(form, isEdit);
      setDrawerOpen(false);
      setDrawerEditingStudent(null);
    } catch (err) {
      setDrawerError(err.message || 'Gagal menyimpan data siswa');
    }
  };

  const handleDelete = async (kode) => {
    setListError('');
    try {
      await deleteSiswa(kode);
      showToast('Data siswa dihapus');
      await refreshAll();
    } catch (err) {
      setListError(err.message || 'Gagal menghapus data siswa');
    }
  };

  const handleNavigate = (page) => {
    setActivePage(page);
    if (page !== 'edit') setSelectedStudent(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenEditPage = (student) => {
    setSelectedStudent(student);
    setActivePage('edit');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuickAdd = () => {
    setDrawerEditingStudent(null);
    setDrawerError('');
    setDrawerOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onQuickAdd={handleOpenQuickAdd}
      />

      {activePage === 'list' && (
        <StudentListPage
          siswaList={siswaList}
          totalAllCount={allSiswa.length}
          jurusanCounts={jurusanCounts}
          jurusanOptions={jurusanOptions}
          loading={loading}
          search={search}
          filterJurusan={filterJurusan}
          toastMessage={toastMessage}
          errorMessage={listError}
          onSearchChange={setSearch}
          onFilterJurusanChange={setFilterJurusan}
          onEditPage={handleOpenEditPage}
          onDelete={handleDelete}
        />
      )}

      {activePage === 'add' && (
        <StudentFormPage
          mode="add"
          student={null}
          jurusanOptions={jurusanOptions}
          suggestedKode={suggestedKode}
          submitting={submitting}
          onSubmit={handleSaveStudent}
          onNavigateList={() => handleNavigate('list')}
        />
      )}

      {activePage === 'edit' && (
        <StudentFormPage
          mode="edit"
          student={selectedStudent}
          jurusanOptions={jurusanOptions}
          suggestedKode={suggestedKode}
          submitting={submitting}
          onSubmit={handleSaveStudent}
          onNavigateList={() => handleNavigate('list')}
        />
      )}

      <Footer />

      <StudentDrawer
        isOpen={drawerOpen}
        editingStudent={drawerEditingStudent}
        jurusanOptions={jurusanOptions}
        suggestedKode={suggestedKode}
        submitting={submitting}
        errorMessage={drawerError}
        onClose={() => setDrawerOpen(false)}
        onSubmit={handleDrawerSubmit}
      />
    </div>
  );
}
