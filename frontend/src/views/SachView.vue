<template>
  <v-card class="mx-auto shadow-lg" max-width="1500" style="border-radius: 20px; overflow: hidden; font-family: 'Times New Roman', serif;">
    <div class="text-white text-center py-6" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
      <h2 class="text-h4 font-weight-bold">QUẢN LÝ SÁCH</h2>
    </div>

    <div class="pa-6 d-flex flex-wrap align-center gap-3" style="background: #f8f9fa;">
      <v-text-field
        v-model="search"
        prepend-inner-icon="mdi-magnify"
        label="Tìm kiếm sách..."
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
        THÊM SÁCH MỚI
      </v-btn>
    </div>

    <!-- BẢNG SÁCH -->
    <v-data-table
      :headers="headers"
      :items="sachs"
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
            <th class="text-center pa-4">MÃ SÁCH</th>
            <th class="text-center pa-4">TÊN SÁCH</th>
            <th class="text-center pa-4">TÁC GIẢ</th>
            <th class="text-center pa-4">NHÀ XUẤT BẢN</th>
            <th class="text-center pa-4">NĂM XB</th>
            <th class="text-center pa-4">SỐ QUYỂN</th>
            <th class="text-center pa-4">ĐƠN GIÁ</th>
            <th class="text-center pa-4">HÀNH ĐỘNG</th>
          </tr>
        </thead>
      </template>

      <template v-slot:item="{ item }">
        <tr style="height: 70px;">
          <td class="text-center pa-4 font-weight-bold">{{ item.MaSach }}</td>
          <td class="text-center pa-4">{{ item.TenSach }}</td>
          <td class="text-center pa-4">
            {{ Array.isArray(item.NguonGocTacGia) ? item.NguonGocTacGia.join(', ') : item.NguonGocTacGia || '—' }}
          </td>
          <td class="text-center pa-4">
            <v-chip small color="deep-purple" dark>
              {{ item.MANXB?.TenNXB || item.TenNXB || "Chưa có NXB" }}
            </v-chip>
          </td>
          <td class="text-center pa-4">{{ item.NamXuatBan || '—' }}</td>
          <td class="text-center pa-4 primary--text font-weight-bold">{{ item.SoQuyen }}</td>
          <td class="text-center pa-4 red--text font-weight-bold">{{ formatCurrency(item.DonGia) }}</td>
          <td class="text-center pa-4">
            <div class="d-flex justify-center gap-3">
              <v-btn @click="sua(item)" icon class="rounded-circle"
                style="background:#FF6D00;width:45px;height:45px;box-shadow:0 0 0 3px white,0 4px 15px rgba(255,109,0,0.6);">
                <v-icon color="white" size="22">mdi-pencil</v-icon>
              </v-btn>
              <v-btn @click="xoa(item.MaSach)" icon class="rounded-circle"
                style="background:#D32F2F;width:45px;height:45px;box-shadow:0 0 0 3px white,0 4px 15px rgba(211,47,47,0.6);">
                <v-icon color="white" size="24">mdi-delete</v-icon>
              </v-btn>
            </div>
          </td>
        </tr>
      </template>
    </v-data-table>

    <!-- DIALOG THÊM / SỬA -->
    <v-dialog v-model="dialog" max-width="900" persistent>
      <v-card class="rounded-xl shadow-xl" style="overflow:hidden;">
        <div class="text-white text-center py-5" style="background:linear-gradient(135deg,#667eea 0%,#764ba2 100%);">
          <h3 class="text-h5 font-weight-bold">
            {{ editItem ? 'SỬA THÔNG TIN SÁCH' : 'THÊM SÁCH MỚI' }}
          </h3>
        </div>
        <v-card-text class="pt-8 pb-4">
          <v-row>
            <v-col cols="12" sm="6">
              <v-text-field v-model="form.MaSach" label="Mã sách *" prepend-icon="mdi-barcode" filled rounded dense :disabled="!!editItem"></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field v-model="form.TenSach" label="Tên sách *" prepend-icon="mdi-book-open-page-variant" filled rounded dense></v-text-field>
            </v-col>
            <v-col cols="12">
              <v-text-field
                v-model="form.NguonGocTacGia"
                label="Tác giả (cách nhau bằng dấu phẩy) *"
                prepend-icon="mdi-account-edit"
                filled rounded dense
                hint="Ví dụ: Nguyễn Nhật Ánh, Tô Hoài"
                persistent-hint
              ></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field v-model="form.TheLoai" label="Thể loại" prepend-icon="mdi-tag" filled rounded dense></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-select
                v-model="form.MANXB"
                :items="nxbList"
                item-text="TenNXB"
                item-value="MANXB"
                label="Nhà xuất bản *"
                prepend-icon="mdi-domain"
                filled rounded dense
              ></v-select>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field v-model="form.NamXuatBan" label="Năm xuất bản" type="number" min="1900" max="2100" prepend-icon="mdi-calendar" filled rounded dense></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field v-model="form.SoQuyen" label="Số quyển *" type="number" prepend-icon="mdi-bookshelf" filled rounded dense></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field v-model="form.DonGia" label="Đơn giá (VNĐ) *" type="number" prepend-icon="mdi-cash" filled rounded dense></v-text-field>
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
      loading: false,
      dialog: false,
      search: "",
      editItem: null,
      sachs: [],
      nxbList: [],
      form: {
        MaSach: "",
        TenSach: "",
        NguonGocTacGia: "",
        TheLoai: "",
        MANXB: "",
        NamXuatBan: "",
        SoQuyen: "",
        DonGia: ""
      },
      headers: [
        { text: 'MÃ SÁCH',      value: 'MaSach',       align: 'center' },
        { text: 'TÊN SÁCH',     value: 'TenSach',      align: 'center' },
        { text: 'TÁC GIẢ',      value: 'NguonGocTacGia', align: 'center' },
        { text: 'NHÀ XUẤT BẢN', value: 'MANXB.TenNXB', align: 'center' },
        { text: 'NĂM XB',       value: 'NamXuatBan',   align: 'center' },
        { text: 'SỐ QUYỂN',    value: 'SoQuyen',      align: 'center' },
        { text: 'ĐƠN GIÁ',      value: 'DonGia',       align: 'center' },
        { text: 'HÀNH ĐỘNG',    value: 'actions',      sortable: false }
      ]
    };
  },

  created() {
    this.load();
  },

  methods: {
    formatCurrency(n) {
      if (!n) return "0 ₫";
      return new Intl.NumberFormat("vi-VN").format(n) + " ₫";
    },

    async load() {
      this.loading = true;
      try {
        const [sachRes, nxbRes] = await Promise.all([
          api.get("/sachs"),
          api.get("/nhaxuatban")
        ]);
        this.sachs = sachRes.data.data || sachRes.data;
        this.nxbList = nxbRes.data.data || nxbRes.data;
      } catch (e) {
        console.error(e);
      }
      this.loading = false;
    },

    moFormThem() {
      this.editItem = null;
      this.form = {
        MaSach: "",
        TenSach: "",
        NguonGocTacGia: "",
        TheLoai: "",
        MANXB: "",
        NamXuatBan: "",
        SoQuyen: "",
        DonGia: ""
      };
      this.dialog = true;
    },

    sua(item) {
      this.editItem = item;
      this.form = {
        ...item,
        NguonGocTacGia: Array.isArray(item.NguonGocTacGia)
          ? item.NguonGocTacGia.join(', ')
          : item.NguonGocTacGia || "",
        MANXB: item.MANXB?.MANXB || item.MANXB || ""
      };
      this.dialog = true;
    },

    async luu() {
      if (!this.form.MaSach || !this.form.TenSach || !this.form.NguonGocTacGia || !this.form.MANXB || !this.form.SoQuyen || !this.form.DonGia) {
        return alert("Vui lòng nhập đầy đủ các trường có dấu (*)");
      }

      const payload = { ...this.form };
      if (typeof payload.NguonGocTacGia === 'string') {
        payload.NguonGocTacGia = payload.NguonGocTacGia
          .split(',')
          .map(s => s.trim())
          .filter(s => s);
      }

      try {
        if (this.editItem) {
          await api.put(`/sachs/${payload.MaSach}`, payload);
        } else {
          await api.post("/sachs", payload);
        }
        this.dialog = false;
        await this.load();
        alert("Thành công!");
      } catch (e) {
        alert("Lỗi: " + (e.response?.data?.message || e.message));
      }
    },

    async xoa(ma) {
      if (confirm("Xóa sách này thật không?")) {
        try {
          await api.delete(`/sachs/${ma}`);
          await this.load();
          alert("Đã xóa!");
        } catch {
          alert("Không thể xóa: sách đang được mượn!");
        }
      }
    }
  }
};
</script>

<style scoped>
.v-card,
.v-card *:not(h2) {
  font-family: 'Times New Roman', serif !important;
  font-size: 16px !important;
  font-weight: normal !important;
}

.v-data-table >>> td {
  font-family: 'Times New Roman', serif !important;
  font-size: 16px !important;
  vertical-align: middle;
}

.v-data-table >>> tr:hover {
  background: #e3f2fd !important;
  transition: all 0.3s;
}
</style>