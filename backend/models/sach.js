const mongoose = require('mongoose');

const SachSchema = new mongoose.Schema({
    
    MaSach: {
        type: String,
        required: [true, 'Mã sách không được để trống'],
        unique: true,
        trim: true,
        uppercase: true,
        index: true
    },
    
    TenSach: { 
        type: String, 
        required: [true, 'Tên sách không được để trống'], 
        trim: true 
    },
   
    DonGia: { 
        type: Number, 
        required: [true, 'Đơn giá không được để trống'], 
        min: [0, 'Đơn giá phải là số dương'] 
    },
   
    SoQuyen: { 
        type: Number, 
        required: [true, 'Số lượng không được để trống'], 
        min: [0, 'Số lượng không thể là số âm'] 
    },
    
    NamXuatBan: { 
        type: Number,
        min: [1000, 'Năm xuất bản không hợp lệ'],
        max: [new Date().getFullYear(), 'Năm xuất bản không thể lớn hơn năm hiện tại']
    },
    
   
    MANXB: { 
        type: String, 
        ref: 'NhaXuatBan',
        required: [true, 'Mã nhà xuất bản không được để trống']
    },
    
  
    NguonGocTacGia: { 
        type: [String],
        required: [true, 'Nguồn gốc/Tác giả không được để trống']
    }
}, { 
    collection: 'sachs',
    timestamps: true 
});

module.exports = mongoose.model('Sach', SachSchema);