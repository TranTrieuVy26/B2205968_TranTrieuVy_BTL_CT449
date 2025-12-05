const express = require('express');
const router = express.Router();
const docGiaController = require('../controllers/docgiaController'); 

router.post('/', docGiaController.createDocGia);
router.get('/', docGiaController.getAllDocGia);
router.get('/:id', docGiaController.getDocGiaById);
router.put('/:id', docGiaController.updateDocGia);
router.delete('/:id', docGiaController.deleteDocGia);

module.exports = router;