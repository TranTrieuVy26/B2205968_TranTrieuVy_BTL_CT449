const TheoDoiMuonSach = require('../models/theodoimuonsach'); 
const Sach = require('../models/sach'); 
const DocGia = require('../models/docgia'); 
const NhanVien = require('../models/nhanvien'); 

const createPopulateOptions = (path, selectFields) => ({
    path: path,
    model: path === 'maSach' ? 'Sach' : path === 'maDocGia' ? 'DocGia' : 'NhanVien',
    localField: path,
    foreignField: path === 'maSach' ? 'MaSach' : path === 'maDocGia' ? 'MaDocGia' : 'MSNV', 
    select: selectFields,
});


// 1. Tạo Phiếu Mượn mới 
exports.createMuonSach = async (req, res) => {
   const { maDocGia, maSach, ngayTraDuKien, nhanVienMuon } = req.body;

    try {
        const sach = await Sach.findOne({ MaSach: maSach.toUpperCase() });
        if (!sach) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy Sách này.' });
        }
        if (sach.SoQuyen <= 0) {
            return res.status(400).json({ success: false, message: 'Sách đã hết, không thể mượn.' });
        }
        
 // 2. Kiểm tra Doc Giả còn hạn thẻ không
        const docgia = await DocGia.findOne({ MaDocGia: maDocGia.toUpperCase() });
        if (!docgia) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy Độc giả.' });
        }
        if (new Date(docgia.NgayHetHan) < new Date()) { 
             return res.status(400).json({ success: false, message: 'Thẻ độc giả đã hết hạn.' });
        }

// 3. Tạo Phiếu Mượn
        const phieuMuon = new TheoDoiMuonSach({
            maDocGia: maDocGia.toUpperCase(),
            maSach: maSach.toUpperCase(),
            nhanVienMuon: nhanVienMuon ? nhanVienMuon.toUpperCase() : null,
            ngayTraDuKien: ngayTraDuKien, 
            trangThai: 'Đang mượn'
        });
        await phieuMuon.save();
  // 4. Cập nhật số lượng Sách
        sach.SoQuyen -= 1; 
        await sach.save();

        res.status(201).json({ success: true, message: 'Tạo phiếu mượn thành công.', data: phieuMuon });

    } catch (error) {
        console.error("Lỗi tạo phiếu mượn:", error.message);
        res.status(400).json({ success: false, message: error.message });
    }
};
exports.createTraSach = async (req, res) => {
    const phieuMuonId = req.params.id; 
    const { nhanVienTra } = req.body;

    try {
        const phieuMuon = await TheoDoiMuonSach.findById(phieuMuonId);
        if (!phieuMuon) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy Phiếu Mượn.' });
        }
        if (phieuMuon.trangThai === 'Đã trả') {
            return res.status(400).json({ success: false, message: 'Sách này đã được trả trước đó.' });
        }
phieuMuon.trangThai = 'Đã trả';
        phieuMuon.ngayTra = new Date();
        phieuMuon.nhanVienTra = nhanVienTra ? nhanVienTra.toUpperCase() : null;     
        await phieuMuon.save();

        await Sach.findOneAndUpdate({ MaSach: phieuMuon.maSach }, { $inc: { SoQuyen: 1 } }); 

        res.status(200).json({ success: true, message: 'Ghi nhận trả sách thành công.', data: phieuMuon });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.getAllTheoDoi = async (req, res) => {
    try {
        const theoDoiList = await TheoDoiMuonSach.find({})
            .populate(createPopulateOptions('maDocGia', 'hoTen MaDocGia'))
            .populate(createPopulateOptions('maSach', 'TenSach MaSach'))
            .populate(createPopulateOptions('nhanVienMuon', 'hoTen MSNV'))
            .populate(createPopulateOptions('nhanVienTra', 'hoTen MSNV'))
            .sort({ ngayMuon: -1 });

        res.status(200).json({ success: true, count: theoDoiList.length, data: theoDoiList });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.getTheoDoiById = async (req, res) => {
    try {
        
        const phieuMuon = await TheoDoiMuonSach.findById(req.params.id) 
            .populate(createPopulateOptions('maDocGia', 'hoTen MaDocGia'))
            .populate(createPopulateOptions('maSach', 'TenSach MaSach'))
            .populate(createPopulateOptions('nhanVienMuon', 'hoTen MSNV'))
            .populate(createPopulateOptions('nhanVienTra', 'hoTen MSNV'));
            
        if (!phieuMuon) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy Phiếu Theo Dõi.' });
        }
        res.status(200).json({ success: true, data: phieuMuon });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};