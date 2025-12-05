const NhanVien = require('../models/nhanvien');
const mongoose = require('mongoose');
const isObjectId = (id) => mongoose.Types.ObjectId.isValid(id) && id.length === 24;

// Tạo Nhân Viên
exports.createNhanVien = async (req, res) => {
    try {
        const nhanvien = new NhanVien(req.body);
        await nhanvien.save();
        nhanvien.Password = undefined; 
        
        res.status(201).json({ success: true, data: nhanvien });
    } catch (error) {
        if (error.code === 11000) { 
            return res.status(400).json({ 
                success: false, 
                message: 'Mã nhân viên hoặc Số điện thoại đã tồn tại.',
                error: error.keyValue
            });
        }
        res.status(400).json({ success: false, message: error.message });
    }
};

exports.getAllNhanVien = async (req, res) => {
    try {
        const nhanviens = await NhanVien.find({}).select('-Password'); 
        res.status(200).json({ success: true, count: nhanviens.length, data: nhanviens });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getNhanVienById = async (req, res) => {
    try {
        const query = isObjectId(req.params.id) ? 
            { _id: req.params.id } : 
            { MSNV: req.params.id.toUpperCase() };
        const nhanvien = await NhanVien.findOne(query).select('-Password'); 
        
        if (!nhanvien) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy Nhân Viên.' });
        }
        res.status(200).json({ success: true, data: nhanvien });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.updateNhanVien = async (req, res) => {
    try {
        const query = isObjectId(req.params.id) ? 
            { _id: req.params.id } : 
            { MSNV: req.params.id.toUpperCase() };
            
        const updateBody = { ...req.body };
        delete updateBody.MSNV; 

        const nhanvien = await NhanVien.findOneAndUpdate(query, updateBody, { new: true, runValidators: true }).select('-Password');
        
        if (!nhanvien) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy Nhân Viên để cập nhật.' });
        }
        res.status(200).json({ success: true, data: nhanvien });
    } catch (error) {
        if (error.code === 11000) { 
            return res.status(400).json({ 
                success: false, 
                message: 'Số điện thoại đã tồn tại.',
                error: error.keyValue
            });
        }
        res.status(400).json({ success: false, message: error.message });
    }
};
exports.deleteNhanVien = async (req, res) => {
    try {
        const query = isObjectId(req.params.id) ? 
            { _id: req.params.id } : 
            { MSNV: req.params.id.toUpperCase() };

        const nhanvien = await NhanVien.findOneAndDelete(query);
        
        if (!nhanvien) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy Nhân Viên để xóa.' });
        }
        res.status(200).json({ success: true, message: 'Đã xóa Nhân Viên thành công.', data: {} });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};