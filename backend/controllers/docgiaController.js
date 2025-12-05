const DocGia = require('../models/docgia');
const mongoose = require('mongoose');
const isObjectId = (id) => mongoose.Types.ObjectId.isValid(id) && id.length === 24;

// 1. Tạo Độc Giả mới (POST /api/docgias)
exports.createDocGia = async (req, res) => {
    try {
        const docGia = new DocGia(req.body); 
        await docGia.save();
        res.status(201).json({ success: true, message: 'Tạo độc giả thành công.', data: docGia });
    } catch (error) {
        // Xử lý lỗi trùng lặp (unique: MaDocGia, DienThoai)
        if (error.code === 11000) { 
            return res.status(400).json({ 
                success: false, 
                message: 'Mã độc giả hoặc Số điện thoại đã tồn tại.',
                error: error.keyValue
            });
        }
        res.status(400).json({ success: false, message: error.message });
    }
};

// 2. Lấy tất cả Độc Giả (GET /api/docgias)
exports.getAllDocGia = async (req, res) => {
    try {
        const docGiaList = await DocGia.find({});
        const formattedList = docGiaList.map(docGia => ({
            ...docGia._doc,
            HoTen: `${docGia.HoLot} ${docGia.Ten}`,
        }));

        res.status(200).json({ success: true, count: docGiaList.length, data: formattedList });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 3. Lấy Độc Giả theo Mã (MaDocGia) hoặc ID (_id) (GET /api/docgias/:id)
exports.getDocGiaById = async (req, res) => {
    try {
        const query = isObjectId(req.params.id) ? 
            { _id: req.params.id } : 
            { MaDocGia: req.params.id.toUpperCase() };

        const docGia = await DocGia.findOne(query);

        if (!docGia) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy Độc Giả.' });
        }
        const formattedDocGia = {
            ...docGia._doc,
            HoTen: `${docGia.HoLot} ${docGia.Ten}`,
        };

        res.status(200).json({ success: true, data: formattedDocGia });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 4. Cập nhật Độc Giả theo Mã (MaDocGia) hoặc ID (_id) (PUT /api/docgias/:id)
exports.updateDocGia = async (req, res) => {
    try {
        const query = isObjectId(req.params.id) ? 
            { _id: req.params.id } : 
            { MaDocGia: req.params.id.toUpperCase() };
        const updateBody = { ...req.body };
        delete updateBody.MaDocGia;

        const updatedDocGia = await DocGia.findOneAndUpdate(query, updateBody, {
            new: true,
            runValidators: true,
        });

        if (!updatedDocGia) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy Độc Giả để cập nhật.' });
        }
        
        const formattedDocGia = {
            ...updatedDocGia._doc,
            HoTen: `${updatedDocGia.HoLot} ${updatedDocGia.Ten}`,
        };
        
        res.status(200).json({ success: true, message: 'Cập nhật độc giả thành công.', data: formattedDocGia });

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

// 5. Xóa Độc Giả theo Mã (MaDocGia) hoặc ID (_id) (DELETE /api/docgias/:id)
exports.deleteDocGia = async (req, res) => {
    try {
        const query = isObjectId(req.params.id) ? 
            { _id: req.params.id } : 
            { MaDocGia: req.params.id.toUpperCase() };
            
        const deletedDocGia = await DocGia.findOneAndDelete(query);

        if (!deletedDocGia) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy Độc Giả để xóa.' });
        }
        res.status(200).json({ success: true, message: 'Xóa độc giả thành công.', data: deletedDocGia });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};