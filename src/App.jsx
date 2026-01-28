import avatar from './assets/avatar.jpg'
import './index.css'

function App() {
  return (
    <div className="cv">
      <img src={avatar} className="avatar" />

      <h1>Hồ Ngọc Chương</h1>
      <p className="title">Fresher Web Developer</p>

      <section>
        <h2><i className="fa-solid fa-user"></i> Giới thiệu</h2>
        <p>
          Tôi đã học qua HTML và CSS, hiện đang học thêm JavaScript
          và React để xây dựng nền tảng lập trình web.
        </p>
      </section>

      <section>
        <h2><i className="fa-solid fa-code"></i> Kỹ năng</h2>
        <ul>
          <li>HTML cơ bản</li>
          <li>CSS cơ bản</li>
          <li>JavaScript (đang học)</li>
          <li>React (mới bắt đầu)</li>
        </ul>
      </section>

      <section>
        <h2><i className="fa-solid fa-bullseye"></i> Mục tiêu</h2>
        <p>
          Mong muốn xây dựng thêm kiến thức web frontend
          và phát triển lên lập trình viên chuyên nghiệp.
        </p>
      </section>

      <section>
        <h2><i className="fa-solid fa-envelope"></i> Liên hệ</h2>
        <p>Email: chuonghn23416@gmail.com</p>
      </section>
    </div>
  )
}

export default App
