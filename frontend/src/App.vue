<template>
  <v-app>
    <v-app-bar app color="teal darken-4" dark elevation="6">
      <v-app-bar-nav-icon @click.stop="drawer = !drawer"></v-app-bar-nav-icon>
      <v-toolbar-title class="font-weight-bold">QUẢN LÝ MƯỢN SÁCH</v-toolbar-title>

      <v-spacer></v-spacer>
      <div class="hidden-sm-and-down">
        <v-btn text to="/docgias">Độc Giả</v-btn>
        <v-btn text to="/nhanviens">Nhân Viên</v-btn>
        <v-btn text to="/sachs">Sách</v-btn>
        <v-btn text to="/nhaxuatbans">Nhà Xuất Bán</v-btn>
        <v-btn text to="/muonsach" class="font-weight-bold">Mượn / Trả Sách</v-btn>
      </div>

      <!-- NÚT ĐĂNG XUẤT  -->
      <v-btn v-if="isLoggedIn" text @click="logout" class="ml-4">
        <v-icon left>mdi-logout</v-icon>
        Đăng xuất
      </v-btn>
    </v-app-bar>

    <!-- Drawer Mobile -->
    <v-navigation-drawer v-model="drawer" app temporary>
      <v-list nav>
        <v-list-item link to="/docgias"><v-list-item-icon><v-icon>mdi-account-multiple</v-icon></v-list-item-icon><v-list-item-title>Độc Giả</v-list-item-title></v-list-item>
        <v-list-item link to="/nhanviens"><v-list-item-icon><v-icon>mdi-account-tie</v-icon></v-list-item-icon><v-list-item-title>Nhân Viên</v-list-item-title></v-list-item>
        <v-list-item link to="/sachs"><v-list-item-icon><v-icon>mdi-book-open-page-variant</v-icon></v-list-item-icon><v-list-item-title>Sách</v-list-item-title></v-list-item>
        <v-list-item link to="/nhaxuatbans"><v-list-item-icon><v-icon>mdi-domain</v-icon></v-list-item-icon><v-list-item-title>Nhà Xuất Bán</v-list-item-title></v-list-item>
        <v-list-item link to="/muonsach"><v-list-item-icon><v-icon>mdi-bookmark-multiple</v-icon></v-list-item-icon><v-list-item-title class="font-weight-bold">Mượn / Trả Sách</v-list-item-title></v-list-item>

        <v-divider class="my-4"></v-divider>

        <!-- NÚT ĐĂNG XUẤT TRONG MENU MOBILE -->
        <v-list-item @click="logout" class="error--text">
          <v-list-item-icon><v-icon color="error">mdi-logout</v-icon></v-list-item-icon>
          <v-list-item-title class="font-weight-bold">Đăng xuất</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-main class="grey lighten-4">
      <v-container fluid class="pa-4 pa-md-8">
        <router-view />
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
export default {
  data() {
    return {
      drawer: false,
      isLoggedIn: false
    }
  },
  created() {
    this.isLoggedIn = localStorage.getItem('token') ? true : false
  },
  methods: {
    logout() {
      this.isLoggedIn = false
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      this.$router.push('/login')
    }
  }
}
</script>