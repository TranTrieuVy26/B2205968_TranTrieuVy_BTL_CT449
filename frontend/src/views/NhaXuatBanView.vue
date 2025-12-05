<template>
  <v-card class="mx-auto shadow-lg" max-width="1500" style="border-radius: 20px; overflow: hidden; font-family: 'Times New Roman', serif;">
    <div class="text-white text-center py-6" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
      <h2 class="text-h4 font-weight-bold ignore-font-style">QUẢN LÝ NHÀ XUẤT BẢN</h2>
    </div>

    <div class="pa-6 d-flex flex-wrap align-center gap-3" style="background: #f8f9fa;">
      <v-text-field
        v-model="search"
        prepend-inner-icon="mdi-magnify"
        label="Tìm kiếm nhà xuất bản..."
        solo dense hide-details clearable
        class="rounded-lg"
        style="max-width: 350px;"
      ></v-text-field>

      <v-spacer></v-spacer>

      <v-btn
        @click="moFormThem"
        x-large
        class="px-6 shadow-lg text-white font-weight-bold"
        style="border-radius: 50px; background: linear-gradient(135deg, #11998e, #38ef7d);"
      >
        <v-icon left>mdi-plus-thick</v-icon>
        THÊM NHÀ XUẤT BẢN
      </v-btn>
    </div>

    <!-- BẢNG DỮ LIỆU -->
    <v-data-table
      :headers="headers"
      :items="nxbs"
      :search="search"
      :loading="loading"
      hide-default-header
      items-per-page="12"
      class="elevation-0"
      locale="vi"
    >
      <template v-slot:header>
        <thead>
          <tr style="background: linear-gradient(90deg, #1976d2, #42a5f5);" class="text-white">
            <th class="text-center pa-4">MÃ NXB</th>
            <th class="text-center pa-4">TÊN NHÀ XUẤT BẢN</th>
            <th class="text-center pa-4">ĐỊA CHỈ</th>
            <th class="text-center pa-4">ĐIỆN THOẠI</th>
            <th class="text-center pa-4">HÀNH ĐỘNG</th>
          </tr>
        </thead>
      </template>

      <template v-slot:item="{ item }">
        <tr style="height: 70px;">
          <td class="text-center pa-4 font-weight-bold">{{ item.MANXB }}</td>
          <td class="text-center pa-4">{{ item.TenNXB }}</td>
          <td class="text-center pa-4">{{ item.DiaChi || '—' }}</td>
          <td class="text-center pa-4">{{ item.DienThoai || '—' }}</td>
          <td class="text-center pa-4">
            <div class="d-flex justify-center gap-3">
              <v-btn @click="sua(item)" icon class="rounded-circle"
                style="background:#FF6D00;width:45px;height:45px;box-shadow:0 0 0 3px white,0 4px 15px rgba(255,109,0,0.6);">
                <v-icon color="white" size="22">mdi-pencil</v-icon>
              </v-btn>
              <v-btn @click="xoa(item.MANXB)" icon class="rounded-circle"
                style="background:#D32F2F;width:45px;height:45px;box-shadow:0 0 0 3px white,0 4px 15px rgba(211,47,47,0.6);">
                <v-icon color="white" size="24">mdi-delete</v-icon>
              </v-btn>
            </div>
          </td>
        </tr>
      </template>
    </v-data-table>

    <!-- DIALOG THÊM / SỬA -->
    <v-dialog v-model="dialog" max-width="800" persistent>
      <v-card class="rounded-xl shadow-xl" style="overflow:hidden;">
        <div class="text-white text-center py-5" style="background:linear-gradient(135deg,#667eea 0%,#764ba2 100%);">
          <h3 class="text-h5 font-weight-bold">
            {{ editItem ? 'SỬA NHÀ XUẤT BẢN' : 'THÊM NHÀ XUẤT BẢN MỚI' }}
          </h3>
        </div>

        <v-card-text class="pt-8 pb-4">
          <v-row>
            <v-col cols="12" sm="6">
              <v-text-field
                v-model="form.MANXB"
                label="Mã NXB *"
                prepend-icon="mdi-barcode"
                filled rounded dense
                :disabled="!!editItem"
              ></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field
                v-model="form.TenNXB"
                label="Tên nhà xuất bản *"
                prepend-icon="mdi-office-building"
                filled rounded dense
              ></v-text-field>
            </v-col>
            <v-col cols="12" sm="8">
              <v-text-field
                v-model="form.DiaChi"
                label="Địa chỉ"
                prepend-icon="mdi-map-marker"
                filled rounded dense
              ></v-text-field>
            </v-col>
            <v-col cols="12" sm="4">
              <v-text-field
                v-model="form.DienThoai"
                label="Điện thoại"
                prepend-icon="mdi-phone"
                filled rounded dense
              ></v-text-field>
            </v-col>
          </v-row>
        </v-card-text>

        <v-card-actions class="pa-6" style="background:#f8f9fa;">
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
import api from "../services/api";

export default {
  data() {
    return {
      search: "",
      loading: false,
      dialog: false,
      editItem: null,
      nxbs: [],
      form: {
        MANXB: "",
        TenNXB: "",
        DiaChi: "",
        DienThoai: ""
      },
      headers: [
        { text: 'MÃ NXB',        value: 'MANXB',      align: 'center' },
        { text: 'TÊN NHÀ XUẤT BẢN', value: 'TenNXB',    align: 'center' },
        { text: 'ĐỊA CHỈ',       value: 'DiaChi',     align: 'center' },
        { text: 'ĐIỆN THOẠI',    value: 'DienThoai',  align: 'center' },
        { text: 'HÀNH ĐỘNG',     value: 'actions',    sortable: false }
      ]
    };
  },

  created() {
    this.load();
  },

  methods: {
    async load() {
      this.loading = true;
      try {
        const res = await api.get("/nhaxuatban");
        this.nxbs = res.data.data || res.data;
      } catch (e) {
        console.error(e);
      }
      this.loading = false;
    },

    moFormThem() {
      this.editItem = null;
      this.form = { MANXB: "", TenNXB: "", DiaChi: "", DienThoai: "" };
      this.dialog = true;
    },

    sua(item) {
      this.editItem = item;
      this.form = { ...item };
      this.dialog = true;
    },

    async luu() {
      if (!this.form.MANXB || !this.form.TenNXB) {
        return alert("Vui lòng nhập đầy đủ Mã NXB và Tên nhà xuất bản!");
      }

      try {
        if (this.editItem) {
          await api.put(`/nhaxuatban/${this.form.MANXB}`, this.form);
        } else {
          await api.post("/nhaxuatban", this.form);
        }
        this.dialog = false;
        await this.load();
        alert("Thành công!");
      } catch (e) {
        alert("Lỗi: " + (e.response?.data?.message || e.message));
      }
    },

    async xoa(ma) {
      if (confirm("Xóa nhà xuất bản này thật không?")) {
        try {
          await api.delete(`/nhaxuatban/${ma}`);
          await this.load();
          alert("Đã xóa!");
        } catch {
          alert("Không thể xóa: có sách đang liên kết với NXB này!");
        }
      }
    }
  }
};
</script>
<style scoped>

.v-card,
.v-card * {
  font-family: 'Times New Roman', serif !important;
  font-size: 16px !important;
}

.ignore-font-style {
  font-family: 'Roboto', sans-serif !important;
  font-size: 34px !important;
  font-weight: 700 !important;
}

.v-data-table >>> td {
  vertical-align: middle;
  font-family: 'Times New Roman', serif !important;
}

.v-data-table >>> tr:hover {
  background: #e3f2fd !important;
  transition: all 0.3s;
}
</style>