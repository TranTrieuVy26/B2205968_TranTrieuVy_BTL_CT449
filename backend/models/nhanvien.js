const mongoose = require('mongoose');

const NhanVienSchema = new mongoose.Schema({
    MSNV: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        uppercase: true,
        index: true
    },
    HoTenNV: { 
        type: String, 
        required: true, 
        trim: true 
    },
    Password: { 
        type: String, 
        required: true
    },
    ChucVu: { 
        type: String, 
        required: true, 
        trim: true 
    },
    DiaChi: { 
        type: String, 
        required: true, 
        trim: true 
    },
    SoDienThoai: { 
        type: String, 
        required: true,
        unique: true, 
        trim: true 
    }
}, { 
    collection: 'nhanviens',
    timestamps: true 
});

module.exports = mongoose.model('NhanVien', NhanVienSchema);
