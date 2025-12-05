<template>
  <div class="container-fluid mt-5 mb-5" style="font-family: 'Times New Roman', serif;">
    <h2 class="mb-5 text-center text-primary fw-bold text-dark">QUẢN LÝ THEO DÕI MƯỢN/TRẢ SÁCH</h2>

    <div v-if="message" :class="['alert fade show mx-auto col-lg-8', isSuccess ? 'alert-success' : 'alert-danger']" role="alert">
      <span class="text-dark">{{ message }}</span>
    </div>

    <div class="row g-5 mb-5">
      <div class="col-12">
        <div class="card shadow-xl border-0 overflow-hidden" style="border-radius: 1.5rem;">
          <div class="card-header text-white text-center py-4" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
            <h4 class="mb-0 fw-bold">TẠO PHIẾU MƯỢN MỚI</h4>
          </div>
          <div class="card-body p-5" style="background: #f8f9fa;">
            <form @submit.prevent="createMuonSach">
              <div class="row g-4">
                <div class="col-md-6">
                  <label class="form-label fw-bold text-dark">Mã Độc Giả <span class="text-danger">*</span></label>
                  <input type="text" class="form-control form-control-lg shadow-sm text-dark" v-model.trim="newPhieu.maDocGia" required placeholder="VD: DG001">
                </div>
                <div class="col-md-6">
                  <label class="form-label fw-bold text-dark">Mã Sách <span class="text-danger">*</span></label>
                  <input type="text" class="form-control form-control-lg shadow-sm text-dark" v-model.trim="newPhieu.maSach" required placeholder="VD: S001">
                </div>
                <div class="col-md-8">
                  <label class="form-label fw-bold text-dark">Ngày Trả Dự Kiến <span class="text-danger">*</span></label>
                  <input type="date" class="form-control form-control-lg shadow-sm text-dark" v-model="newPhieu.ngayTraDuKien" required>
                </div>
                <div class="col-md-4">
                  <label class="form-label fw-bold text-dark">Ghi Chú (tùy chọn)</label>
                  <input type="text" class="form-control form-control-lg shadow-sm text-dark" v-model="newPhieu.ghiChu">
                </div>
              </div>
              <div class="text-center mt-5">
                <button type="submit" class="btn fw-bold text-white shadow-lg"
                  style="border-radius:50px;padding:14px 40px;background:linear-gradient(135deg,#667eea,#764ba2);border:none">
                  TẠO PHIẾU MƯỢN NGAY
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>

    <div class="row g-5 mb-5">
      <div class="col-12">
        <div class="card shadow-xl border-0 overflow-hidden" style="border-radius: 1.5rem;">
          <div class="card-header text-white text-center py-4" style="background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);">
            <h4 class="mb-0 fw-bold">GHI NHẬN TRẢ SÁCH NHANH</h4>
          </div>
          <div class="card-body p-5" style="background: #f0fffc;">
            <form @submit.prevent="quickTraSach">
              <div class="row g-4 align-items-end">
                <div class="col-md-5">
                  <label class="form-label fw-bold text-dark">Mã Độc Giả <span class="text-danger">*</span></label>
                  <input type="text" class="form-control form-control-lg shadow-sm text-dark"
                        v-model.trim="quickTra.maDocGia" required placeholder="VD: DG001" @keyup.enter="quickTraSach">
                </div>
                <div class="col-md-5">
                  <label class="form-label fw-bold text-dark">Mã Sách <span class="text-danger">*</span></label>
                  <input type="text" class="form-control form-control-lg shadow-sm text-dark"
                        v-model.trim="quickTra.maSach" required placeholder="VD: S001" @keyup.enter="quickTraSach">
                </div>
                <div class="col-md-2 text-center">
                  <button type="submit" class="btn btn-success fw-bold shadow-sm text-back"
                    style="border-radius:50px;padding:10px 28px;background:linear-gradient(135deg,#11998e,#38ef7d);border:none">
                    TRẢ SÁCH
                  </button>
                </div>
              </div>

              <div v-if="phieuDangMuon" class="mt-4 p-4 bg-white rounded-3 shadow-sm border border-success">
                <p class="mb-2 fw-bold text-success">Tìm thấy phiếu mượn đang hoạt động:</p>
                <div class="row small text-dark">
                  <div class="col-6"><strong>Độc giả:</strong> {{ phieuDangMuon.maDocGia?.hoTen || phieuDangMuon.maDocGia }}</div>
                  <div class="col-6"><strong>Sách:</strong> {{ phieuDangMuon.maSach?.TenSach || phieuDangMuon.maSach }}</div>
                  <div class="col-6"><strong>Ngày mượn:</strong> {{ formatDate(phieuDangMuon.ngayMuon) }}</div>
                  <div class="col-6"><strong>Hạn trả:</strong> <span class="text-danger fw-bold">{{ formatDate(phieuDangMuon.ngayTraDuKien) }}</span></div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>

    <div class="row g-5 mb-5">
    <div class="col-12">
        <div class="card shadow-xl border-0 overflow-hidden" style="border-radius: 1.5rem;">
            <div class="card-header text-white text-center py-4" 
                style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
                <h4 class="mb-0 fw-bold">TÌM KIẾM & LỌC PHIẾU MƯỢN</h4>
            </div>
            <div class="card-body p-5" style="background: #fff5f8;">
                <div class="row g-4">
                    <div class="col-md-4">
                        <input type="text" class="form-control form-control-lg shadow-sm text-dark" 
                            v-model="searchQuery" placeholder="Tìm theo tên độc giả, mã DG, tên sách...">
                    </div>
                    <div class="col-md-3">
                        <select class="form-select form-select-lg shadow-sm text-dark" v-model="filterTrangThai">
                            <option value="">Tất cả trạng thái</option>
                            <option value="Đang mượn">Đang mượn</option>
                            <option value="Đã trả">Đã trả</option>
                            <option value="Quá hạn">Quá hạn</option>
                        </select>
                    </div>
                     <div class="text-center mt-5">
                        <button 
                            @click="fetchTheoDoiList" 
                            class="btn fw-bold shadow px-4 py-3 text-white"
                            style="background:#17a2b8; border-radius: 0.8rem;"
                        >
                            Làm mới danh sách
                        </button>

                        <button 
                            @click="exportExcel" 
                            class="btn fw-bold shadow px-4 py-3 text-white"
                            style="background:#28a745; border-radius: 0.8rem;"
                        >
                            Xuất Excel
                        </button>
                    </div>
                    </div>
            

        <div class="mt-4">
  <div class="d-flex w-100 text-center fw-bold g-0" style="overflow: hidden;"> 
    
    <div class="flex-fill" style="min-width: 0;"> 
      <div class="p-4" style="background: #dbeafe; color: #1e40af;">
        <div class="mb-1">Tổng phiếu</div>
        <div class="fs-3">{{ theoDoiList.length }}</div>
      </div>
    </div>

    <div class="flex-fill" style="min-width: 0;">
      <div class="p-4" style="background: #fef9c3; color: #92400e;">
        <div class="mb-1">Đang mượn</div>
        <div class="fs-3">{{ dangMuonCount }}</div>
      </div>
    </div>

    <div class="flex-fill" style="min-width: 0;">
      <div class="p-4" style="background: #fce7f3; color: #be123c;">
        <div class="mb-1">Quá hạn</div>
        <div class="fs-3">{{ quaHanCount }}</div>
      </div>
    </div>

    <div class="flex-fill" style="min-width: 0;">
      <div class="p-4" style="background: #d1fae5; color: #065f46;">
        <div class="mb-1">Đã trả</div>
        <div class="fs-3">{{ daTraCount }}</div>
      </div>
    </div>

  </div>
</div>
          </div>
        </div>
      </div>
    </div>

 <div class="card shadow-lg border-0 overflow-hidden" style="border-radius: 1.5rem;">
  <div class="card-header text-white text-center py-5" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
    <h4 class="mb-0 fw-bold fs-2">DANH SÁCH PHIẾU MƯỢN ({{ filteredList.length }})</h4>
  </div>
  
  <div class="card-body p-0 bg-white">
    <!-- Loading -->
    <div v-if="isLoading" class="text-center py-5">
      <div class="spinner-border text-primary" style="width: 3.5rem; height: 3.5rem;"></div>
      <p class="mt-3 fs-5 text-muted">Đang tải dữ liệu...</p>
    </div>

    <!-- Không có dữ liệu -->
    <div v-else-if="filteredList.length === 0" class="text-center py-5">
      <p class="mt-4 fs-4 text-muted fw-medium">Không tìm thấy phiếu mượn nào</p>
    </div>

    <!-- Có dữ liệu -->
    <div v-else class="table-responsive">
      <table class="table table-hover mb-0 align-middle text-center text-dark">
        <thead class="table-light text-dark fw-bold">
          <tr>
            <th style="width: 5%;">#</th>
            <th style="width: 15%;">ĐỘC GIẢ</th>
            <th style="width: 16%;">SÁCH</th>
            <th style="width: 12%;">NGÀY MƯỢN</th>
            <th style="width: 12%;">HẠN TRẢ</th>
            <th style="width: 12%;">TRẢ THỰC TẾ</th>
            <th style="width: 12%;">TRẠNG THÁI</th>
            <th style="width: 16%;">THAO TÁC</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(phieu, index) in filteredList" :key="phieu._id"
              :class="{ 'table-danger': phieu.trangThai === 'Đang mượn' && isQuaHan(phieu.ngayTraDuKien) }">
            <td class="fw-bold">{{ index + 1 }}</td>
            
            <td class="text-start">
              <div class="fw-bold">{{ phieu.maDocGia?.hoTen || '' }}</div>
              <small class="text-muted">({{ phieu.maDocGia?.MaDocGia || phieu.maDocGia }})</small>
            </td>
            
            <td class="text-start">
              <div class="fw-bold">{{ phieu.maSach?.TenSach || '' }}</div>
              <small class="text-muted">({{ phieu.maSach?.MaSach || phieu.maSach }})</small>
            </td>
            
            <td>{{ formatDate(phieu.ngayMuon) }}</td>
            <td class="text-danger fw-bold">{{ formatDate(phieu.ngayTraDuKien) }}</td>
            
            <td>
              <span v-if="phieu.ngayTra" class="text-success fw-bold">
                {{ formatDate(phieu.ngayTra) }}
              </span>
              <span v-else class="text-danger fw-bold">Chưa trả</span>
            </td>
            
            <!-- TRẠNG THÁI -->
            <td>
              <span class="badge rounded-pill px-4 py-2 fs-6 fw-bold"
                    :class="phieu.trangThai === 'Đang mượn' 
                      ? (isQuaHan(phieu.ngayTraDuKien) ? 'bg-danger' : 'bg-warning')
                      : 'bg-success'">
                {{ phieu.trangThai }}
                <span v-if="phieu.trangThai === 'Đang mượn' && isQuaHan(phieu.ngayTraDuKien)">
                  (Quá hạn)
                </span>
              </span>
            </td>
            
            <!-- THAO TÁC -->
            <td class="text-center">
              <button v-if="phieu.trangThai === 'Đang mượn'"
                      @click="showTraSachModal(phieu)"
                      class="btn btn-warning btn-md fw-bold shadow-sm px-4 me-2"
                      style="border-radius: 30px; min-width: 110px;"
                      data-bs-toggle="modal" data-bs-target="#traSachModal">
                Trả sách
              </button>
              
              <span v-else class="text-success fw-bold me-3">Đã trả</span>
              <button @click="confirmDelete(phieu)"
                      class="btn btn-danger btn-md fw-bold shadow-sm"
                      style="border-radius: 30px; width: 40px; height: 40px;"
                      title="Xóa phiếu mượn">
                <i class="bi bi-trash"></i>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</div>

    <div class="modal fade" id="traSachModal" tabindex="-1" aria-labelledby="traSachModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content rounded-xl shadow-lg">
          <div class="modal-header bg-danger text-dark text-center py-3" style="border-top-left-radius: 1rem; border-top-right-radius: 1rem;">
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
         </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import * as XLSX from "xlsx"
import { ref, onMounted, computed, nextTick } from 'vue'
import axios from 'axios'

const API_URL = 'http://localhost:3000/api/theodoimuonsachs'
const SACH_API = 'http://localhost:3000/api/sachs'

const theoDoiList = ref([])
const isLoading = ref(true)
const message = ref('')
const isSuccess = ref(false)

const newPhieu = ref({ maDocGia: '', maSach: '', ngayTraDuKien: '', ghiChu: '' })
const quickTra = ref({ maDocGia: '', maSach: '' })
const phieuDangMuon = ref(null)

const selectedPhieuId = ref(null)
const nhanVienTra = ref('')

const searchQuery = ref('')
const filterTrangThai = ref('')

const showMessage = (msg, success = true) => {
  message.value = msg
  isSuccess.value = success
  setTimeout(() => message.value = '', 6000)
}

const formatDate = (date) => date ? new Date(date).toLocaleDateString('vi-VN') : '-'

const isQuaHan = (ngayTraDuKien) => {
  if (!ngayTraDuKien) return false
  return new Date(ngayTraDuKien) < new Date().setHours(0, 0, 0, 0)
}

const filteredList = computed(() => {
  let list = theoDoiList.value
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(item =>
      (item.maDocGia?.hoTen?.toLowerCase().includes(q)) ||
      (item.maDocGia?.MaDocGia?.toLowerCase().includes(q)) ||
      (item.maSach?.TenSach?.toLowerCase().includes(q)) ||
      (item.maSach?.MaSach?.toLowerCase().includes(q))
    )
  }
  if (filterTrangThai.value === 'Quá hạn') {
    list = list.filter(p => p.trangThai === 'Đang mượn' && isQuaHan(p.ngayTraDuKien))
  } else if (filterTrangThai.value) {
    list = list.filter(p => p.trangThai === filterTrangThai.value)
  }
  return list
})

const dangMuonCount = computed(() => theoDoiList.value.filter(p => p.trangThai === 'Đang mượn').length)
const daTraCount = computed(() => theoDoiList.value.filter(p => p.trangThai === 'Đã trả').length)
const quaHanCount = computed(() => theoDoiList.value.filter(p => p.trangThai === 'Đang mượn' && isQuaHan(p.ngayTraDuKien)).length)

const fetchTheoDoiList = async () => {
  isLoading.value = true
  try {
    const res = await axios.get(API_URL)
    theoDoiList.value = (res.data.data || res.data || [])
  } catch (err) {
    showMessage('Lỗi tải danh sách!', false)
  } finally {
    isLoading.value = false
  }
}

const createMuonSach = async () => {
  const maDocGia = newPhieu.value.maDocGia.trim().toUpperCase()
  const maSach = newPhieu.value.maSach.trim().toUpperCase()
  const ngayTraDuKien = newPhieu.value.ngayTraDuKien

  if (!maDocGia || !maSach || !ngayTraDuKien) {
    return showMessage('Vui lòng nhập đầy đủ thông tin!', false)
  }

  try {
    const allRes = await axios.get(API_URL)
    const allList = allRes.data.data || allRes.data || []
    const isBorrowing = allList.some(p =>
      p.maDocGia?.MaDocGia === maDocGia &&
      p.maSach?.MaSach === maSach &&
      p.trangThai === 'Đang mượn'
    )
    if (isBorrowing) return showMessage('Độc giả này đang mượn cuốn sách này rồi!', false)

    let sach
    try {
      const sachRes = await axios.get(`${SACH_API}/${maSach}`)
      sach = sachRes.data.data || sachRes.data
    } catch {
      return showMessage('Không tìm thấy sách!', false)
    }
    if (!sach || sach.SoQuyen <= 0) {
      return showMessage(`Sách "${sach?.TenSach || maSach}" đã hết!`, false)
    }

    await axios.post(API_URL, {
      maDocGia, maSach, ngayTraDuKien,
      ghiChu: newPhieu.value.ghiChu || '',
      nhanVienMuon: 'NV001'
    })

    showMessage(`Tạo phiếu thành công! Còn lại ${sach.SoQuyen - 1} cuốn`, true)
    newPhieu.value = { maDocGia: '', maSach: '', ngayTraDuKien: '', ghiChu: '' }
    fetchTheoDoiList()
  } catch (err) {
    showMessage(err.response?.data?.message || 'Lỗi tạo phiếu!', false)
  }
}

const quickTraSach = async () => {
  const maDocGia = quickTra.value.maDocGia.trim().toUpperCase()
  const maSach = quickTra.value.maSach.trim().toUpperCase()

  if (!maDocGia || !maSach) return showMessage('Nhập đầy đủ mã!', false)

  try {
    const res = await axios.get(API_URL, { params: { maDocGia, maSach, trangThai: 'Đang mượn' } })
    const phieu = (res.data.data || res.data || [])[0]
    if (!phieu) {
      phieuDangMuon.value = null
      return showMessage('Không tìm thấy phiếu mượn!', false)
    }
    phieuDangMuon.value = phieu
    await axios.put(`${API_URL}/tra-sach/${phieu._id}`, { nhanVienTra: 'NV001' })
    showMessage('Trả sách thành công!', true)
    quickTra.value = { maDocGia: '', maSach: '' }
    phieuDangMuon.value = null
    fetchTheoDoiList()
  } catch (err) {
    phieuDangMuon.value = null
    showMessage(err.response?.data?.message || 'Lỗi trả sách!', false)
  }
}

const showTraSachModal = (phieu) => {
  selectedPhieuId.value = phieu._id
  nhanVienTra.value = ''
}

const createTraSach = async () => {
  if (!nhanVienTra.value.trim()) {
    return showMessage('Nhập mã nhân viên!', false)
  }
  
  try {
    await axios.put(`${API_URL}/tra-sach/${selectedPhieuId.value}`, {
      nhanVienTra: nhanVienTra.value.toUpperCase()
    })
    
    showMessage('Trả sách thành công!', true)
    nhanVienTra.value = ''
    fetchTheoDoiList()
  } catch (err) {
    showMessage(err.response?.data?.message || 'Lỗi!', false)
  }
}

const exportExcel = () => {
  const data = filteredList.value.map((p, i) => ({
    STT: i + 1,
    'Mã Độc Giả': p.maDocGia?.MaDocGia || p.maDocGia,
    'Họ Tên': p.maDocGia?.hoTen || 'Không rõ',
    'Mã Sách': p.maSach?.MaSach || p.maSach,
    'Tên Sách': p.maSach?.TenSach || 'Không rõ',
    'Ngày Mượn': formatDate(p.ngayMuon),
    'Hạn Trả': formatDate(p.ngayTraDuKien),
    'Trả Thực Tế': p.ngayTra ? formatDate(p.ngayTra) : 'Chưa trả',
    'Trạng Thái': p.trangThai + (isQuaHan(p.ngayTraDuKien) ? ' (Quá hạn)' : ''),
  }))

  const ws = XLSX.utils.json_to_sheet(data)
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, "PhieuMuon")
  XLSX.writeFile(wb, `PhieuMuon_${new Date().toISOString().slice(0,10)}.xlsx`)

  showMessage('Xuất Excel thành công!', true)
}


onMounted(fetchTheoDoiList)
</script>

<style scoped>
.container-fluid {
  font-family: 'Times New Roman', serif;
}

.alert {
  position: fixed;
  top: 100px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 9999;
  width: 90%;
  max-width: 600px;
}
.table-danger {
  background-color: #f8d7da !important;
}
.text-dark { 
  color: #212529 !important; 
}
.text-muted {
  color: #6c757d !important;
}

.table th, .table td {
    color: #212529 !important; 
}

.form-control, .form-select {
    color: #212529 !important; 
}

.modal-body p {
  color: #212529 !important;
}

.badge.bg-warning, .badge.bg-danger, .badge.bg-success {
  color: #212529 !important; 
}

.btn-info.text-back, 
.btn-success.text-back, 
.btn-danger.text-back,
.btn.fw-bold.text-back {
    color: rgb(11, 11, 11) !important;
}

.modal-header.bg-danger .modal-title {
    color: #212529 !important;
}
.modal-header.bg-danger .btn-close {
    filter: invert(1); 
}

</style>