const express = require('express');
const router = express.Router();
const theoDoiController = require('../controllers/theodoimuonsachController'); 

router.post('/', theoDoiController.createMuonSach);
router.get('/', theoDoiController.getAllTheoDoi);
router.get('/:id', theoDoiController.getTheoDoiById);
router.put('/tra-sach/:id', theoDoiController.createTraSach); 

module.exports = router;