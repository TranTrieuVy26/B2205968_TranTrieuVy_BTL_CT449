import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import vuetify from './plugins/vuetify'
//import 'material-design-icons-iconfont/dist/material-design-icons.css'

const admin = {
  tenDangNhap: "admin",
  matKhau: "Admin@123",
  role: "admin",
  hoTen: "Quản Trị Viên",
  ngayTao: new Date().toISOString()
}

let users = JSON.parse(localStorage.getItem('users') || '[]')
if (!users.some(u => u.role === 'admin')) {
  users.push(admin)
  localStorage.setItem('users', JSON.stringify(users))
  console.log("Đã tạo tài khoản admin mặc định!")
}
createApp(App)
  .use(router)
  .use(vuetify)
  .mount('#app')