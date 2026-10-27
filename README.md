# 💖 Web Tỏ Tình Dễ Thương - "Làm Người Yêu Tớ Nha?"

<p align="center">
  <img src="https://img.shields.io/badge/Status-Go--Live%20🚀-success?style=for-the-badge&logo=rocket" alt="Go-Live" />
  <img src="https://img.shields.io/badge/JavaScript-Vanilla%20ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="Vanilla JS" />
  <img src="https://img.shields.io/badge/HTML5-Semantic-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-Modern%20Animations-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/Dependencies-0%20(Pure%20Web)-blueviolet?style=for-the-badge" alt="Zero Dependencies" />
</p>

<p align="center">
  Một trang web tỏ tình lãng mạn, tinh tế và đầy bất ngờ dành cho crush. Được xây dựng hoàn toàn bằng <strong>HTML, CSS và JavaScript thuần</strong> với hiệu ứng Canvas sống động, tương tác nút bấm "năn nỉ" độc đáo và hiệu ứng pháo hoa trái tim bùng nổ khi nhận được lời đồng ý.
</p>

---

## 🌐 Trải Nghiệm Trực Tiếp (Live Demo)

- **Website URL:** [https://web-to-tinh-two.vercel.app](https://web-to-tinh-two.vercel.app)
- **Repository:** [hoangmanhtruong-uet-dev/My-confession-protocol-say-you-love-me](https://github.com/hoangmanhtruong-uet-dev/My-confession-protocol-say-you-love-me)

---

## ✨ Điểm Nhấn & Tính Năng Nổi Bật

### 1. 🌌 Hiệu Ứng Bầu Trời Sao & Trái Tim Bay (Canvas API)
- Sử dụng HTML5 Canvas để tạo hiệu ứng các hạt sao lấp lánh và trái tim bồng bềnh chuyển động chậm.
- Tối ưu hóa hiệu năng, tự động nhận diện tỉ lệ màn hình (Retina / high-DPI) và co giãn mượt mà theo kích thước cửa sổ.

### 2. 🥺 Tương Tác Nút Bấm "Không Cho Từ Chối"
- **Nút "Từ chối":** Mỗi lần crush bấm, nút sẽ teo nhỏ dần, kèm theo các câu năn nỉ đổi mới liên tục:
  > *"Ơ kìa, nghĩ lại xíu đi mà..."*  
  > *"Đừng từ chối vội nha, cho tớ thêm một cơ hội bé xíu thôi..."*  
  > *"Cậu bấm đồng ý đi, tớ hứa sẽ ngoan và thương cậu thật nhiều..."*  
  > Đến lần thứ 6, nút từ chối biến mất hoàn toàn!
- **Nút "Đồng ý":** Phóng to dần theo từng lần từ chối, chiếm trọn tâm điểm màn hình để người ấy không thể chối từ.

### 3. 🎆 Pháo Hoa Trái Tim Bùng Nổ (Heart Burst Particles)
- Hiệu ứng tung hàng chục hạt trái tim bay tỏa 360 độ sống động từ tọa độ nút bấm khi được nhấp.

### 4. 💌 Lời Nhắn Nhủ & Lời Hứa Chân Thành
- Khu vực **Lời Hứa Nhỏ** hiển thị 3 thông điệp chân thành: *Quan tâm*, *Lắng nghe*, *Thật lòng*.
- Thiết kế orbit ánh trăng xoay tròn huyền ảo kết hợp gradient tông hồng ngọt ngào (Rose / Peach / Mint pastel).

### 5. 💖 Popup Chúc Mừng & Thả Tim Liên Tục
- Khi bấm "Đồng ý", một Modal ngọt ngào mở ra: *"Tớ yêu cậu nhiều lắm! Vậy từ hôm nay, cho tớ được chăm sóc nụ cười của cậu nhé."*
- Có nút **"Thả tim tiếp"** để crush bấm bung lụa trái tim thỏa thích.

---

## 📂 Cấu Trúc Dự Án

```plaintext
My-confession-protocol-say-you-love-me/
├── index.html        # Giao diện chính, cấu trúc ngữ nghĩa semantic & modal
├── styles.css        # Toàn bộ hiệu ứng thị giác, animations, glassmorphism & responsive
├── script.js         # Logic xử lý Canvas, tương tác nút, hiệu ứng pháo hoa & modal
├── server.mjs        # Server Node.js tĩnh gọn nhẹ dùng để chạy thử cục bộ
└── README.md         # Tài liệu hướng dẫn dự án
```

---

## 🚀 Hướng Dẫn Chạy Cục Bộ (Local Development)

Dự án là trang tĩnh thuần (Pure Static Web), không cần cài đặt package nặng nề (`node_modules`).

### Cách 1: Chạy bằng Node.js có sẵn trong dự án

```bash
node server.mjs
```
Truy cập trình duyệt tại địa chỉ: **[http://127.0.0.1:5500](http://127.0.0.1:5500)**

### Cách 2: Chạy trực tiếp
- Mở trực tiếp file `index.html` bằng trình duyệt bất kỳ (Chrome, Safari, Edge, Cốc Cốc,...).
- Hoặc sử dụng extension **Live Server** trên VS Code.

---

## 🛠️ Hướng Dẫn Tùy Biến (Customization)

Bạn có thể dễ dàng biến trang web thành của riêng mình chỉ với vài thao tác chỉnh sửa:

### 1. Đổi lời nhắn & câu hỏi
Mở file [index.html](file:///d:/Go-Live/Web/No-Production/web%20t%E1%BB%8F%20t%C3%ACnh/index.html):
- Thay đổi dòng tiêu đề tại thẻ `<h1 id="title">`:
  ```html
  <h1 id="title">Làm người yêu tớ nha?</h1>
  ```
- Thay đổi bức thư ngắn tại thẻ `<p class="letter">`.
- Chỉnh sửa 3 lời hứa tại `<section class="promise-strip">`.

### 2. Đổi các câu nài nỉ khi bị từ chối
Mở file [script.js](file:///d:/Go-Live/Web/No-Production/web%20t%E1%BB%8F%20t%C3%ACnh/script.js) và chỉnh sửa mảng `pleadLines`:
```javascript
const pleadLines = [
  "Ơ kìa, nghĩ lại xíu đi mà, tớ thích cậu nhiều lắm đó.",
  "Đừng từ chối vội nha, cho tớ thêm một cơ hội bé xíu thôi.",
  "Cậu bấm đồng ý đi, tớ hứa sẽ ngoan và thương cậu thật nhiều.",
  // Thêm các câu đáng yêu của bạn vào đây...
];
```

### 3. Đổi bảng màu chủ đạo
Mở file [styles.css](file:///d:/Go-Live/Web/No-Production/web%20t%E1%BB%8F%20t%C3%ACnh/styles.css) và điều chỉnh các biến CSS tại `:root`:
```css
:root {
  --rose: #e7356f;       /* Màu hồng điểm nhấn */
  --rose-deep: #b71950;  /* Màu hồng đậm khi hover/active */
  --peach: #ffbd91;      /* Tông cam đào ấm áp */
  --mint: #8ee6d0;       /* Tông xanh bạc hà dịu mát */
}
```

---

## 🚢 Hướng Dẫn Triển Khai (Go-Live Deployment)

Trang web có thể đưa lên internet miễn phí trong 1 phút qua các nền tảng sau:

### 1. GitHub Pages (Đơn giản nhất)
1. Đẩy mã nguồn lên GitHub repository:
   ```bash
   git add .
   git commit -m "feat: release go-live website to tinh"
   git push origin main
   ```
2. Vào **Settings** của repository trên GitHub ➔ Chọn tab **Pages** (bên menu trái).
3. Tại phần **Build and deployment** ➔ **Branch**: chọn `main` và thư mục `/ (root)` ➔ Bấm **Save**.
4. Chờ 1–2 phút, website của bạn sẽ hoạt động tại:  
   `https://<username>.github.io/<repo-name>/`

### 2. Vercel hoặc Netlify
- Đăng nhập [Vercel](https://vercel.com) hoặc [Netlify](https://netlify.com).
- Chọn **Add New Project** ➔ Import repository `web-to-tinh`.
- Nhấn **Deploy** (không cần cấu hình build command hay output folder).

---

## 💡 Đóng Góp & Bản Quyền

- Dự án được phát triển với tình cảm và sự chân thành.
- Mọi người có thể tự do Fork, Star ⭐ hoặc chỉnh sửa để gửi tặng cho crush của mình!
- Chúc bạn tỏ tình thành công! 🎉💑
