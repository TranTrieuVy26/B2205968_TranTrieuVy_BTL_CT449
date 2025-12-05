<template>
  <v-card class="mx-auto shadow-lg" max-width="1500" style="border-radius: 20px; overflow: hidden;">
    <div class="text-white text-center py-6" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
      <h2 class="text-h4 font-weight-bold">QUẢN LÝ ĐỘC GIẢ</h2>
    </div>
    <div class="pa-6 d-flex flex-wrap align-center gap-3" style="background: #f8f9fa;">
      <v-text-field
        v-model="search"
        prepend-inner-icon="mdi-magnify"
        label="Tìm kiếm độc giả..."
        solo dense hide-details
        class="rounded-lg"
        style="max-width: 350px;"
      ></v-text-field>

      <v-spacer></v-spacer>

      <v-btn
        @click="moFormThem"
        x-large
        class="px-6 shadow-lg Times New Roman text-white"
        style="border-radius: 50px; background: linear-gradient(135deg, #11998e, #38ef7d);"
      >
        <v-icon left>mdi-plus-thick</v-icon>
        THÊM ĐỘC GIẢ MỚI
      </v-btn>
    </div>

    <!-- BẢNG ĐỘC GIẢ -->
    <v-data-table
      :headers="headers"
      :items="docgias"
      :search="search"
      :loading="loading"
      class="elevation-0"
      items-per-page="12"
    >
      <template v-slot:item.Phai="{ item }">
        <v-chip :color="item.Phai === 'Nam' ? 'blue' : 'pink'" dark small>
          {{ item.Phai }}
        </v-chip>
      </template>

      <template v-slot:item.actions="{ item }">
        <v-btn icon color="warning" @click="sua(item)" class="mr-2">
          <v-icon>mdi-pencil</v-icon>
        </v-btn>
        <v-btn icon color="error" @click="xoa(item.MaDocGia)">
          <v-icon>mdi-delete</v-icon>
        </v-btn>
      </template>
    </v-data-table>

    <!-- DIALOG -->
    <v-dialog v-model="dialog" max-width="700" persistent>
      <v-card class="rounded-xl shadow-xl" style="overflow: hidden;">
        <div class="text-white text-center py-5" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
          <h3 class="text-h5 font-weight-bold">
            {{ editItem ? 'SỬA THÔNG TIN ĐỘC GIẢ' : 'THÊM ĐỘC GIẢ MỚI' }}
          </h3>
        </div>

        <v-card-text class="pt-8 pb-4">
          <v-row>
            <v-col cols="12" sm="6">
              <v-text-field
                v-model="form.MaDocGia"
                label="Mã độc giả *"
                prepend-icon="mdi-card-account-details"
                filled rounded dense
                :disabled="!!editItem"
              ></v-text-field>
            </v-col>

            <v-col cols="12" sm="6">
              <v-text-field v-model="form.HoLot" label="Họ và tên lót *" prepend-icon="mdi-account" filled rounded dense />
            </v-col>

            <v-col cols="12" sm="6">
              <v-text-field v-model="form.Ten" label="Tên *" prepend-icon="mdi-account-outline" filled rounded dense />
            </v-col>

            <v-col cols="12" sm="6">
              <v-text-field
                v-model="form.NgaySinh"
                type="date"
                label="Ngày sinh"
                prepend-icon="mdi-cake-variant"
                filled rounded dense
              />
            </v-col>

           <v-col cols="12" sm="6">
            <v-select
              v-model="form.Phai"
              :items="['Nam', 'Nữ', 'Khác']"
              label="Giới tính"
              prepend-icon="mdi-gender-male-female"
              filled
              rounded
              dense
            ></v-select>
          </v-col>


            <v-col cols="12" sm="6">
              <v-text-field v-model="form.DienThoai" label="Số điện thoại" prepend-icon="mdi-phone" filled rounded dense />
            </v-col>

            <v-col cols="12">
              <v-text-field v-model="form.DiaChi" label="Địa chỉ" prepend-icon="mdi-home" filled rounded dense />
            </v-col>
          </v-row>
        </v-card-text>

        <v-card-actions class="pa-6" style="background: #f8f9fa;">
          <v-spacer></v-spacer>
          <v-btn large @click="dialog = false" class="px-6">Hủy bỏ</v-btn>
          <v-btn large color="success" class="px-8 font-weight-bold" @click="luu" :loading="loading">
            <v-icon left>mdi-check-bold</v-icon>
            {{ editItem ? 'CẬP NHẬT' : 'THÊM MỚI' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-card>
</template>

<script>
import api from '../services/api'

export default {
  data() {
    return {
      loading: false,
      dialog: false,
      editItem: null,
      search: '',
      docgias: [],
      form: {
        MaDocGia: '',
        HoLot: '',
        Ten: '',
        NgaySinh: '',
        Phai: 'Nam',
        DiaChi: '',
        DienThoai: ''
      },

      headers: [
        { text: 'MÃ ĐỘC GIẢ', value: 'MaDocGia', align: 'start' },
        { text: 'HỌ VÀ TÊN LÓT', value: 'HoLot' },
        { text: 'TÊN', value: 'Ten' },
        { text: 'PHÁI', value: 'Phai', align: 'center' },
        { text: 'NGÀY THÁNG NĂM SINH', value: 'NgaySinh', align: 'center' },
        { text: 'ĐỊA CHỈ', value: 'DiaChi' },
        { text: 'SĐT', value: 'DienThoai', align: 'center' },
        { text: 'HÀNH ĐỘNG', value: 'actions', sortable: false, align: 'center' }
      ]
    }
  },

  created() {
    this.load()
  },

  methods: {
    async load() {
      this.loading = true
      try {
        const res = await api.get('/docgias')
        this.docgias = res.data.data || res.data
      } catch (e) {
        console.error(e)
      }
      this.loading = false
    },

    moFormThem() {
      this.editItem = null
      this.form = { MaDocGia: '', HoLot: '', Ten: '', NgaySinh: '', Phai: 'Nam', DiaChi: '', DienThoai: '' }
      this.dialog = true
    },

    sua(item) {
      this.editItem = item
      this.form = { ...item }
      this.dialog = true
    },

    async luu() {
      if (!this.form.MaDocGia || !this.form.HoLot || !this.form.Ten) {
        return this.$toast.error('Vui lòng nhập đầy đủ thông tin bắt buộc!')
      }

      try {
        if (this.editItem) {
          await api.put(`/docgias/${this.form.MaDocGia}`, this.form)
        } else {
          await api.post('/docgias', this.form)
        }

        this.dialog = false
        this.load()
        this.$toast.success('Thành công!')
      } catch (e) {
        this.$toast.error('Lỗi: ' + (e.response?.data?.message || e.message))
      }
    },

    async xoa(ma) {
      if (confirm('Xóa độc giả này thật không?')) {
        try {
          await api.delete(`/docgias/${ma}`)
          this.load()
          this.$toast.success('Đã xóa!')
        } catch (e) {
          this.$toast.error('Không thể xóa!')
        }
      }
    }
  }
}
</script>
