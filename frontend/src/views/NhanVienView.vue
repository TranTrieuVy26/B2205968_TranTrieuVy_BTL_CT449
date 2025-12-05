<template>
  <v-card class="mx-auto shadow-lg" max-width="1500" style="border-radius: 20px; overflow: hidden;">
    <div class="text-white text-center py-6" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
      <h2 class="text-h4 font-weight-bold">QUẢN LÝ NHÂN VIÊN</h2>

    </div>

    <div class="pa-6 d-flex flex-wrap align-center gap-3" style="background: #f8f9fa;">
      <v-text-field
        v-model="search"
        prepend-inner-icon="mdi-magnify"
        label="Tìm kiếm nhân viên..."
        solo dense hide-details clearable
        class="rounded-lg"
        style="max-width: 350px;"
      ></v-text-field>

      <v-spacer></v-spacer>

      <v-btn
        @click="moFormThem"
        x-large
        class="px-6 shadow-lg text-white"
        style="border-radius: 50px; background: linear-gradient(135deg, #11998e, #38ef7d);"
      >
        <v-icon left>mdi-plus-thick</v-icon>
        THÊM NHÂN VIÊN MỚI
      </v-btn>
    </div>

    <v-data-table
      :headers="headers"
      :items="nhanviens"
      :search="search"
      :loading="loading"
      class="elevation-0"
      hide-default-header
      items-per-page="12"
      dense
    >
      <template v-slot:header>
        <thead>
          <tr style="background: linear-gradient(90deg, #1976d2, #42a5f5);" class="text-white">
            <th class="text-center pa-4 text-subtitle-1">MSNV</th>
            <th class="text-center pa-4 text-subtitle-1">HỌ VÀ TÊN</th>
            <th class="text-center pa-4 text-subtitle-1">GIỚI TÍNH</th>
            <th class="text-center pa-4 text-subtitle-1">NGÀY SINH</th>
            <th class="text-center pa-4 text-subtitle-1">SỐ ĐT</th>
            <th class="text-center pa-4 text-subtitle-1">CHỨC VỤ</th>
            <th class="text-center pa-4 text-subtitle-1">ĐỊA CHỈ</th>
            <th class="text-center pa-4 text-subtitle-1">HÀNH ĐỘNG</th>
          </tr>
        </thead>
      </template>

      <template v-slot:item="{ item }">
        <tr class="text-center" style="height: 70px;">
          <td class="pa-4 text-h6">{{ item.MSNV }}</td>
          <td class="pa-4 text-h6">{{ item.HoTenNV }}</td>
          <td class="pa-4">
            <v-chip
              small
              :color="item.GioiTinh === 'Nam' ? '#e1f5fe' : '#fce4ec'"
              :text-color="item.GioiTinh === 'Nam' ? '#0277bd' : '#c2185b'"
            >
              {{ item.GioiTinh }}
            </v-chip>
          </td>
          <td class="pa-4">{{ formatDate(item.NgaySinh) }}</td>
          <td class="pa-4">{{ item.SoDienThoai }}</td>
          <td class="pa-4">
            <v-chip color="purple" dark small>
              {{ item.ChucVu || 'Nhân viên' }}
            </v-chip>
          </td>
          <td class="pa-4">{{ item.DiaChi || 'Chưa cập nhật' }}</td>

          <td class="pa-4">
            <div class="d-flex justify-center">
              <v-btn
                @click="sua(item)"
                rounded="circle"
                class="mx-2"
                style="
                  background: #FF6D00;
                  width: 45px; height: 45px;
                  min-width: 45px;
                  box-shadow: 0 0 0 3px white, 0 4px 10px rgba(255,109,0,0.5);
                "
              >
                <v-icon color="white" size="22">mdi-pencil</v-icon>
              </v-btn>

              <v-btn
                @click="xoa(item.MSNV)"
                rounded="circle"
                class="mx-2"
                style="
                  background: #D32F2F;
                  width: 45px; height: 45px;
                  min-width: 45px;
                  box-shadow: 0 0 0 3px white, 0 4px 10px rgba(211,47,47,0.5);
                "
              >
                <v-icon color="white" size="24">mdi-delete</v-icon>
              </v-btn>
            </div>
          </td>

        </tr>
      </template>
    </v-data-table>

    <v-dialog v-model="dialog" max-width="750" persistent>
      <v-card class="rounded-xl shadow-xl" style="overflow: hidden;">
        <div class="text-white text-center py-5" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
          <h3 class="text-h5">
            {{ editItem ? 'SỬA THÔNG TIN NHÂN VIÊN' : 'THÊM NHÂN VIÊN MỚI' }}
          </h3>
        </div>
        <v-card-text class="pt-8 pb-4">
          <v-row>
            <v-col cols="12" sm="6">
              <v-text-field v-model="form.MSNV" label="Mã số nhân viên (MSNV) *" prepend-icon="mdi-badge-account-horizontal" filled rounded dense :disabled="!!editItem"></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field v-model="form.HoTenNV" label="Họ và tên nhân viên *" prepend-icon="mdi-account" filled rounded dense></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field v-model="form.SoDienThoai" label="Số điện thoại *" prepend-icon="mdi-phone" filled rounded dense></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field
                v-model="form.Password"
                :type="showPass ? 'text' : 'password'"
                label="Mật khẩu *"
                v-if="!editItem"
                prepend-icon="mdi-lock"
                :append-icon="showPass ? 'mdi-eye' : 'mdi-eye-off'"
                @click:append="showPass = !showPass"
                filled rounded dense
              ></v-text-field>
              <small v-if="editItem" class="grey--text ml-8">Để trống nếu không đổi mật khẩu</small>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field v-model="form.NgaySinh" label="Ngày sinh" type="date" prepend-icon="mdi-cake-variant" filled rounded dense></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-select v-model="form.GioiTinh" :items="['Nam', 'Nữ']" label="Giới tính" prepend-icon="mdi-gender-male-female" filled rounded dense></v-select>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field v-model="form.ChucVu" label="Chức vụ" prepend-icon="mdi-briefcase" filled rounded dense></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field v-model="form.DiaChi" label="Địa chỉ" prepend-icon="mdi-home" filled rounded dense></v-text-field>
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions class="pa-6" style="background: #f8f9fa;">
          <v-spacer></v-spacer>
          <v-btn large @click="dialog = false" class="px-6">Hủy bỏ</v-btn>
          <v-btn large color="success" class="px-8" @click="luu" :loading="loading">
            <v-icon left>mdi-check-bold</v-icon>
            {{ editItem ? 'CẬP NHẬT' : 'THÊM MỚI' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-card>
</template>

<script>
import api from "../services/api"

export default {
  data() {
    return {
      loading: false,
      dialog: false,
      editItem: null,
      search: '',
      showPass: false,
      nhanviens: [],
      form: {
        MSNV: '', HoTenNV: '', SoDienThoai: '', Password: '',
        NgaySinh: '', GioiTinh: 'Nam', ChucVu: '', DiaChi: ''
      },
      headers: [
        { text: 'MSNV',        value: 'MSNV',          align: 'center' },
        { text: 'HỌ VÀ TÊN',   value: 'HoTenNV',       align: 'center' },
        { text: 'GIỚI TÍNH',   value: 'GioiTinh',      align: 'center' },
        { text: 'NGÀY SINH',   value: 'NgaySinh',      align: 'center' },
        { text: 'SỐ ĐT',       value: 'SoDienThoai',   align: 'center' },
        { text: 'CHỨC VỤ',     value: 'ChucVu',        align: 'center' },
        { text: 'ĐỊA CHỈ',     value: 'DiaChi',        align: 'center' },
        { text: 'HÀNH ĐỘNG',   value: 'actions',       sortable: false },
      ]
    }
  },
  created() { this.load() },
  methods: {
    formatDate(date) {
      if (!date) return '—'
      const d = new Date(date)
      return `${d.getDate().toString().padStart(2,'0')}/${(d.getMonth()+1).toString().padStart(2,'0')}/${d.getFullYear()}`
    },
    async load() {
      this.loading = true
      try {
        const res = await api.get('/nhanviens')
        this.nhanviens = res.data.data || res.data
      } catch (e) { console.error(e) }
      this.loading = false
    },
    moFormThem() {
      this.editItem = null
      this.showPass = false
      this.form = { MSNV: '', HoTenNV: '', SoDienThoai: '', Password: '', NgaySinh: '', GioiTinh: 'Nam', ChucVu: '', DiaChi: '' }
      this.dialog = true
    },
    sua(item) {
      this.editItem = item
      this.form = { ...item, Password: '' }
      this.showPass = false
      this.dialog = true
    },
    async luu() {
      if (!this.form.MSNV || !this.form.HoTenNV || !this.form.SoDienThoai) return alert('Nhập đầy đủ thông tin bắt buộc!')
      if (!this.editItem && !this.form.Password) return alert('Mật khẩu bắt buộc khi thêm mới!')

      const data = { ...this.form }
      if (this.editItem && !data.Password) delete data.Password

      try {
        this.editItem
          ? await api.put(`/nhanviens/${this.form.MSNV}`, data)
          : await api.post('/nhanviens', data)
        this.dialog = false
        this.load()
        alert('Thành công!')
      } catch (e) {
        alert('Lỗi: ' + (e.response?.data?.message || e.message))
      }
    },
    async xoa(msnv) {
      if (confirm('Xóa nhân viên này thật không?')) {
        try {
          await api.delete(`/nhanviens/${msnv}`)
          this.load()
          alert('Đã xóa!')
        } catch (e) { alert('Không thể xóa!') }
      }
    }
  }
}
</script>
<style scoped>
.v-card, .v-card *:not(h2) {
  font-family: "Times New Roman", serif !important;
  font-weight: normal !important;
  font-size: 16px !important; 
}

.v-data-table >>> tr:hover {
  background: #e3f2fd !important;
  transition: all 0.3s;
}

.v-data-table th {
  font-family: "Times New Roman", serif !important;
  font-weight: normal !important;
  font-size: 16px !important;
}
.v-btn, .v-chip, .v-text-field, .v-select {
  font-family: "Times New Roman", serif !important;
  font-weight: normal !important;
  font-size: 16px !important;
}

</style>