const mongoose = require('mongoose');

const TheoDoiMuonSachSchema = new mongoose.Schema({
    maDocGia: {
        type: String,
        ref: 'DocGia', 
        required: true
    },
    maSach: {
        type: String,
        ref: 'Sach', 
        required: true
    },
    ngayMuon: {
        type: Date,
        required: true,
        default: Date.now 
    },
    ngayTraDuKien: {
        type: Date,
        required: true
    },
    ngayTra: {
        type: Date,
        default: null
    },
    nhanVienMuon: { 
        type: String,
        ref: 'NhanVien'
    },
    nhanVienTra: { 
        type: String,
        ref: 'NhanVien'
    },
    trangThai: {
        type: String,
        enum: ['Đang mượn', 'Đã trả'],
        default: 'Đang mượn',
        required: true
    },
    ghiChu: {
        type: String,
        trim: true
    }
}, { 
    collection: 'theodoimuonsachs',
    timestamps: true 
});

module.exports = mongoose.model('TheoDoiMuonSach', TheoDoiMuonSachSchema);
