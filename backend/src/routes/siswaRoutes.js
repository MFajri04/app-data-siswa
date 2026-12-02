const express = require('express');
const router = express.Router();
const {
  getAllSiswa,
  getSiswaByKode,
  createSiswa,
  updateSiswa,
  deleteSiswa,
} = require('../controllers/siswaController');

router.get('/', getAllSiswa);
router.get('/:kode', getSiswaByKode);
router.post('/', createSiswa);
router.put('/:kode', updateSiswa);
router.delete('/:kode', deleteSiswa);

module.exports = router;
