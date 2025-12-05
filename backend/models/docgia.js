const mongoose = require('mongoose');

const DocGiaSchema = new mongoose.Schema({
   
    MaDocGia: {
        type: String,
        required: [true, 'Mã độc giả không được để trống'],
        unique: true,
        trim: true,
        uppercase: true,
        index: true
    },
   
    HoLot: { 
        type: String, 
        required: [true, 'Họ lót không được để trống'], 
        trim: true 
    },
    
    Ten: { 
        type: String, 
        required: [true, 'Tên không được để trống'], 
        trim: true 
    },
    
    NgaySinh: { 
        type: Date,
        required: false 
    },
    
    Phai: {
        type: String,
        enum: ['Nam', 'Nữ', 'Khác'], 
        default: 'Khác'
    },
    
    DiaChi: { 
        type: String, 
        required: [true, 'Địa chỉ không được để trống'], 
        trim: true 
    },
    
    DienThoai: { 
        type: String, 
        required: [true, 'Số điện thoại không được để trống'], 
        unique: true,
        trim: true 
    }
}, { 
    collection: 'docgias',
    timestamps: true 
});

module.exports = mongoose.model('DocGia', DocGiaSchema);