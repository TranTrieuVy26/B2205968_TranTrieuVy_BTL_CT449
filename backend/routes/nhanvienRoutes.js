const express = require('express');
const router = express.Router();
const nhanVienController = require('../controllers/nhanvienController'); 

router.post('/', nhanVienController.createNhanVien);
router.get('/', nhanVienController.getAllNhanVien);
router.get('/:id', nhanVienController.getNhanVienById);
router.put('/:id', nhanVienController.updateNhanVien);
router.delete('/:id', nhanVienController.deleteNhanVien);

module.exports = router;