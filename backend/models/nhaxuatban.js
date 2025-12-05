const mongoose = require('mongoose');

const NhaXuatBanSchema = new mongoose.Schema({
   
    MANXB: {
        type: String,
        required: [true, 'Mã nhà xuất bản không được để trống'],
        unique: true, 
        trim: true,
        uppercase: true,
        index: true
    },
   
    TenNXB: {
        type: String,
        required: [true, 'Tên nhà xuất bản không được để trống'],
        trim: true
    },
    
    DiaChi: {
        type: String,
        required: [true, 'Địa chỉ không được để trống'],
        trim: true
    }
}, { 
    collection: 'nhaxuatbans', 
    timestamps: true 
});

module.exports = mongoose.model('NhaXuatBan', NhaXuatBanSchema);