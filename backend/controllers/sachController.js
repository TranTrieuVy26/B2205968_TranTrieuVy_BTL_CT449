const Sach = require('../models/sach');

const sachPopulateOptions = {
    path: 'MANXB',
    model: 'NhaXuatBan',
    localField: 'MANXB',
    foreignField: 'MANXB',
    select: 'TenNXB DiaChi'
};

// 1. Tạo Sách mới 
exports.createSach = async (req, res) => {
    try {
        const sach = new Sach(req.body); 
        await sach.save(); 
        res.status(201).json({ success: true, data: sach }); 
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// 2. Lấy tất cả Sách (getAllSach) 
exports.getAllSach = async (req, res) => {
    try {
        const sachs = await Sach.find({}).populate(sachPopulateOptions); 
        res.status(200).json({ success: true, count: sachs.length, data: sachs });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 3. Lấy Sách theo ID
exports.getSachById = async (req, res) => {
    try {
        const sachId = req.params.id.toUpperCase(); 
        
        const sach = await Sach.findOne({ MaSach: sachId }).populate(sachPopulateOptions);
        
        if (!sach) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy Sách.' });
        }
        res.status(200).json({ success: true, data: sach });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 4. Cập nhật Sách 
exports.updateSach = async (req, res) => {
    try {
        const sachId = req.params.id.toUpperCase(); 
        const sach = await Sach.findOneAndUpdate(
            { MaSach: sachId }, 
            req.body, 
            { new: true, runValidators: true } 
        ).populate(sachPopulateOptions); 
        
        if (!sach) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy Sách để cập nhật.' });
        }
        res.status(200).json({ success: true, data: sach });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// 5. Xóa Sách 
exports.deleteSach = async (req, res) => {
    try {
        const sachId = req.params.id.toUpperCase(); 
        const sach = await Sach.findOneAndDelete({ MaSach: sachId });
        
        if (!sach) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy Sách để xóa.' });
        }
        res.status(200).json({ success: true, message: 'Đã xóa Sách thành công.', data: {} });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};