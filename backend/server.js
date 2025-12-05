const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const cors = require('cors');
dotenv.config();
const app = express();

const connectDB = async () => {
    try {
        mongoose.set('debug', true); 
        await mongoose.connect(process.env.MONGO_URI);
        console.log(' MongoDB đã kết nối thành công!');
    } catch (error) {
        console.error(` Lỗi kết nối MongoDB: ${error.message}`);
      
        process.exit(1);
    }
};

app.use(cors()); 
app.use(express.json());
const docGiaRoutes = require('./routes/docgiaRoutes');
const nhanVienRoutes = require('./routes/nhanvienRoutes'); 
const sachRoutes = require('./routes/sachRoutes');
const nhaXuatBanRoutes = require('./routes/nhaxuatbanRoutes');
const theoDoiMuonSachRoutes = require('./routes/theodoimuonsachRoutes');
app.get('/', (req, res) => {
    res.send('API Thư Viện (QUANLIMUONSACH) đang hoạt động...');
});

app.use('/api/docgias', docGiaRoutes);
app.use('/api/nhanviens', nhanVienRoutes);
app.use('/api/sachs', sachRoutes);
app.use('/api/nhaxuatban', nhaXuatBanRoutes);
app.use('/api/theodoimuonsachs', theoDoiMuonSachRoutes);

app.use((req, res, next) => {
    const error = new Error(`Không tìm thấy đường dẫn: ${req.originalUrl}`);
    res.status(404);
    next(error); 
});
app.use((err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode);
    res.json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
});

connectDB().then(() => {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
        console.log(`Server đang chạy trong môi trường ${process.env.NODE_ENV || 'development'} trên cổng ${PORT}`);
        console.log(`Truy cập tại: http://localhost:${PORT}`);
    });
});