<template>
  <div class="d-flex align-center justify-center min-vh-100 bg-grey-lighten-4">
    <v-card width="420" class="pa-8" elevation="20" rounded="xl">
      <h2 class="text-center mb-6 teal--text text--darken-4 font-weight-bold">
        ĐĂNG KÝ TÀI KHOẢN
      </h2>

      <v-form @submit.prevent="register">
        <!-- Tên đăng nhập -->
        <v-text-field
          v-model="form.tenDangNhap"
          label="Tên đăng nhập"
          prepend-icon="mdi-account"
          solo
          clearable
          :rules="usernameRules"
          required
          class="mb-3"
        ></v-text-field>

        <!-- Mật khẩu -->
        <v-text-field
          v-model="form.matKhau"
          :type="showPass ? 'text' : 'password'"
          label="Mật khẩu"
          prepend-icon="mdi-lock"
          :append-icon="showPass ? 'mdi-eye' : 'mdi-eye-off'"
          @click:append="showPass = !showPass"
          solo
          :rules="passwordRules"
          required
          class="mb-3"
        ></v-text-field>

        <!-- Xác nhận mật khẩu -->
        <v-text-field
          v-model="form.xacNhanMK"
          :type="showConfirm ? 'text' : 'password'"
          label="Xác nhận mật khẩu"
          prepend-icon="mdi-lock-check"
          :append-icon="showConfirm ? 'mdi-eye' : 'mdi-eye-off'"
          @click:append="showConfirm = !showConfirm"
          solo
          :rules="confirmPasswordRules"
          required
        ></v-text-field>

        <v-btn
          type="submit"
          block
          x-large
          color="teal darken-4"
          dark
          class="mt-6 font-weight-bold"
          :loading="loading"
          :disabled="!isFormValid"
        >
          ĐĂNG KÝ NGAY
        </v-btn>

        <div class="text-center mt-6">
          <router-link to="/login" class="text-decoration-none teal--text text--darken-2">
            Đã có tài khoản? <strong>Đăng nhập ngay</strong>
          </router-link>
        </div>
      </v-form>
    </v-card>
  </div>
</template>

<script>
export default {
  data() {
    return {
      showPass: false,
      showConfirm: false,
      loading: false,
      form: {
        tenDangNhap: '',
        matKhau: '',
        xacNhanMK: ''
      }
    }
  },

  computed: {
    usernameRules() {
      return [
        v => !!v || 'Tên đăng nhập không được để trống',
        v => v.length >= 4 || 'Tối thiểu 4 ký tự',
        v => !this.isUsernameTaken || 'Tên đăng nhập đã tồn tại'
      ]
    },

    passwordRules() {
      return [
        v => !!v || 'Mật khẩu không được để trống',
        v => v.length >= 6 || 'Mật khẩu ít nhất 6 ký tự',
        v => v.length <= 20 || 'Mật khẩu không quá 20 ký tự',
        v => /[A-Z]/.test(v) || 'Phải có ít nhất 1 chữ hoa',
        v => /[0-9]/.test(v) || 'Phải có ít nhất 1 số',
        v => /[^A-Za-z0-9]/.test(v) || 'Phải có ít nhất 1 ký tự đặc biệt'
      ]
    },

    confirmPasswordRules() {
      return [
        v => !!v || 'Vui lòng xác nhận mật khẩu',
        v => v === this.form.matKhau || 'Mật khẩu xác nhận không khớp'
      ]
    },

    isUsernameTaken() {
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      return users.some(u => u.tenDangNhap === this.form.tenDangNhap)
    },

    isFormValid() {
      return (
        this.form.tenDangNhap &&
        this.form.matKhau &&
        this.form.xacNhanMK === this.form.matKhau &&
        this.form.matKhau.length >= 6 &&
        /[A-Z]/.test(this.form.matKhau) &&
        /[0-9]/.test(this.form.matKhau) &&
        /[^A-Za-z0-9]/.test(this.form.matKhau) &&
        !this.isUsernameTaken
      )
    }
  },

  methods: {
    register() {
      if (!this.isFormValid) return
      this.loading= true;
setTimeout(() => {
 this.loading = false ;
 this.$router.push ('/login') ;
} , 300);
    }
  }
}
</script>

<style scoped>
.min-vh-100 {
  min-height: 100vh;
}
</style>