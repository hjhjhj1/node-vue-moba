const express = require("express")

const app = express()

app.set('secret', 'i2u34y12oi3u4y8')

app.use(require('cors')())
app.use(express.json())
app.use('/', express.static(__dirname + '/web'))
app.use('/admin', express.static(__dirname + '/admin'))
app.use('/uploads', express.static(__dirname + '/uploads'))

require('./plugins/db')(app)

// 初始化默认管理员用户
const AdminUser = require('./models/AdminUser')
async function initDefaultUser() {
  try {
    const user = await AdminUser.findOne({ username: 'admin' })
    if (!user) {
      await AdminUser.create({
        username: 'admin',
        password: 'admin123'
      })
      console.log('默认管理员用户已创建：用户名: admin, 密码: admin123')
    }
  } catch (error) {
    console.error('初始化默认用户失败:', error.message)
  }
}
initDefaultUser()

require('./routes/admin')(app)
require('./routes/web')(app)

app.listen(3000, () => {
  console.log('http://localhost:3000');
});