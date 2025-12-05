const NhaXuatBan = require('../models/nhaxuatban');

exports.getAllNXB = async (req, res) => {
    try {
        const nxbs = await NhaXuatBan.find();
        return res.status(200).json(nxbs);
    } catch (error) {
        return res.status(500).json({ 
            message: 'Lỗi server khi lấy danh sách Nhà Xuất Bản: ' + error.message 
        });
    }
};
exports.getNXBById = async (req, res) => {
    try {
        console.log(`Đang tìm kiếm NXB với MANXB: ${req.params.id}`);
        const nxb = await NhaXuatBan.findOne({ MANXB: req.params.id });
        if (!nxb) {
            return res.status(404).json({ message: 'Không tìm thấy Nhà Xuất Bản.' });
        }
        return res.status(200).json(nxb);
    } catch (error) {
        return res.status(500).json({ 
            message: 'Lỗi server khi tìm kiếm Nhà Xuất Bản: ' + error.message 
        });
    }
};

exports.createNXB = async (req, res) => {
    const nxbData = Array.isArray(req.body) ? req.body : [req.body];

    try {
        const newNXBs = nxbData.map(nxb => {
           const manxb = nxb.MANXB ? nxb.MANXB.toUpperCase() : null; 
            if (!manxb) {
               throw new Error("MANXB is required.");
            }
            return new NhaXuatBan({ ...nxb, MANXB: manxb });
        });

        const savedNXBs = await NhaXuatBan.insertMany(newNXBs, { ordered: false });
        return res.status(201).json(savedNXBs);
    } catch (error) {
        if (error.code === 11000) { 
            return res.status(400).json({ message: 'Mã Nhà Xuất Bản đã tồn tại.' });
        }
       return res.status(400).json({ 
            message: 'Thêm Nhà Xuất Bản thất bại: ' + error.message 
        });
    }
};
exports.updateNXB = async (req, res) => {
    try {
       const updatedNXB = await NhaXuatBan.findOneAndUpdate(
            { MANXB: req.params.id }, 
            req.body, 
            { new: true, runValidators: true } 
        );
        
        if (!updatedNXB) {
            return res.status(404).json({ message: 'Không tìm thấy Nhà Xuất Bản để cập nhật.' });
        }
        return res.status(200).json(updatedNXB);
    } catch (error) {
        return res.status(400).json({ 
            message: 'Cập nhật Nhà Xuất Bản thất bại: ' + error.message 
        });
    }
};
exports.deleteNXB = async (req, res) => {
    try {
        const result = await NhaXuatBan.findOneAndDelete({ MANXB: req.params.id });
        
        if (!result) {
            return res.status(404).json({ message: 'Không tìm thấy Nhà Xuất Bản để xóa.' });
        }
        return res.status(200).json({ message: 'Nhà Xuất Bản đã được xóa thành công.' });
    } catch (error) {
        return res.status(500).json({ 
            message: 'Lỗi server khi xóa Nhà Xuất Bản: ' + error.message 
        });
    }
};