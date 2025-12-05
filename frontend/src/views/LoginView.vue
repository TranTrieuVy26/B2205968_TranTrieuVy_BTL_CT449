<template>
  <div class="auth-bg d-flex align-center justify-center min-vh-100">
    <v-card max-width="520" class="pa-8 pa-md-10 rounded-xl elevation-24">
      <div class="text-center mb-8">
        <v-icon size="80" color="teal darken-4" class="mb-4">mdi-library</v-icon>
        <h1 class="text-h4 font-weight-bold teal--text text--darken-4">
          Đăng nhập hệ thống
        </h1>
       
      </div>

      <v-form ref="form" @submit.prevent="login">
        <v-text-field
          v-model="tenDangNhap"
          label="Tên đăng nhập"
          prepend-inner-icon="mdi-account-circle"
          outlined
          dense
          clearable
          :rules="[v => !!v || 'Nhập tên đăng nhập']"
          class="mb-4 rounded-lg"
          color="teal"
          autofocus
        ></v-text-field>

        <v-text-field
          v-model="matKhau"
          :type="showPass ? 'text' : 'password'"
          label="Mật khẩu"
          prepend-inner-icon="mdi-lock"
          :append-inner-icon="showPass ? 'mdi-eye' : 'mdi-eye-off'"
          @click:append-inner="showPass = !showPass"
          outlined
          dense
          :rules="[v => !!v || 'Nhập mật khẩu']"
          class="mb-6 rounded-lg"
          color="teal"
          @keyup.enter="login"
        ></v-text-field>

        <v-btn
          type="submit"
          block
          large
          :loading="loading"
          :disabled="loading"
          :color="btnColor"
          class="white--text font-weight-bold py-6 rounded-lg text-h6"
        >
          <v-icon left>{{ btnIcon }}</v-icon>
          {{ btnText }}
        </v-btn>
      </v-form>

      <div v-if="selectedRole === 'admin'" class="text-center mt-4">
        <v-chip small color="red lighten-4" text-color="red darken-3">
          <v-icon small left>mdi-alert</v-icon>
          Chỉ dành cho quản trị viên hệ thống
        </v-chip>
      </div>

      <div class="text-center mt-8">
        <span class="grey--text text--darken-2">Chưa có tài khoản?</span>
        <router-link to="/register" class="ml-2 teal--text text--darken-4 font-weight-bold text-decoration-none">
          Đăng ký ngay →
        </router-link>
      </div>

      <div class="text-center mt-10 text-caption grey--text">
        © 2025 QUANLIMOONSACH – Thư viện số hiện đại
      </div>
    </v-card>
  </div>
</template>

<script>
const ADMIN_CREDENTIALS = {
  tenDangNhap: "admin",
  matKhau: "123456",
  role: "admin",
  hoTen: "Quản Trị Viên Hệ Thống",
};

export default {
  data() {
    return {
      valid: false,
      loading: false,
      showPass: false,
      tenDangNhap: "",
      matKhau: "",
      selectedRole: "docgia",
    };
  },

  computed: {
    btnText() {
      return this.selectedRole === "admin"
        ? "ĐĂNG NHẬP ADMIN"
        : "ĐĂNG NHẬP ĐỘC GIẢ";
    },
    btnIcon() {
      return this.selectedRole === "admin" ? "mdi-shield-key" : "mdi-login";
    },
    btnColor() {
      return this.selectedRole === "admin" ? "red darken-3" : "teal darken-4";
    },
  },

  methods: {
    async login() {
      const { valid } = await this.$refs.form.validate();
      if (!valid) return;

      this.loading = true;
      let user = null;

      // ADMIN
      if (this.selectedRole === "admin") {
        if (
          this.tenDangNhap === ADMIN_CREDENTIALS.tenDangNhap &&
          this.matKhau === ADMIN_CREDENTIALS.matKhau
        ) {
          user = ADMIN_CREDENTIALS;
        } else {
          this.$toast.error("Sai tài khoản hoặc mật khẩu Quản trị viên!");
          this.loading = false;
          return;
        }
      }

      // ĐỘC GIẢ
      else {
        const users = JSON.parse(localStorage.getItem("users") || "[]");

        user = users.find(
          (u) =>
            u.tenDangNhap === this.tenDangNhap &&
            u.matKhau === this.matKhau &&
            u.role === this.selectedRole
        );

        if (!user) {
          this.$toast.error("Sai tên đăng nhập hoặc mật khẩu!");
          this.loading = false;
          return;
        }
      }

      // LƯU LOCAL
      localStorage.setItem("token", "logged-in-2025");
      localStorage.setItem("role", user.role);
      localStorage.setItem("currentUser", JSON.stringify(user));

      this.$toast.success(`Chào mừng ${user.hoTen || user.tenDangNhap}!`);

      await this.$router.push("/docgias");

      this.loading = false;
    },
  },
};
</script>

<style scoped>
.auth-bg {
  background: linear-gradient(135deg, #ccfbf1 0%, #e0f2fe 100%);
  min-height: 100vh;
}
.v-card {
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.18) !important;
}
.v-btn {
  transition: all 0.35s ease;
}
.v-btn:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25) !important;
}
</style>
