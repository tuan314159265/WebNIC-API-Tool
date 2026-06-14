# Quy trình thêm API mới vào Domain_api Portal

Hệ thống được thiết kế theo dạng module để Tuấn dễ dàng mở rộng mà không làm bẩn file code chính.

## Cấu trúc thư mục
- `js/core/api-client.js`: Chứa hàm `apiRequest` dùng chung.
- `js/modules/`: Chứa các file logic riêng cho từng nhóm API (Contact, Domain, Registrant...).
- `js/main.js`: Quản lý việc chuyển đổi giữa các module.

## Các bước thêm một module mới (Ví dụ: Registrant)

### Bước 1: Tạo file module mới
Tạo file `js/modules/registrant.js` với nội dung mẫu:
```javascript
import { apiRequest } from '../core/api-client.js';

export const RegistrantModule = {
    render: () => {
        return `
            <div class="module-header">
                <h2><i class="fa-solid fa-user-shield"></i> Registrant Management</h2>
            </div>
            <div class="card">
                <h3>Get Registrant List (GET)</h3>
                <button class="btn btn-primary" id="btnGetRegistrant">Gửi yêu cầu</button>
            </div>
        `;
    },
    init: () => {
        document.getElementById('btnGetRegistrant').addEventListener('click', async () => {
            await apiRequest('GET', '/domain/v2/registrant/list');
        });
    }
};
```

### Bước 2: Đăng ký module trong `js/main.js`
1. Import module mới: `import { RegistrantModule } from './modules/registrant.js';`
2. Thêm vào đối tượng `modules`:
   ```javascript
   const modules = {
       'contact': ContactModule,
       'domain': DomainModule,
       'registrant': RegistrantModule // Thêm dòng này
   };
   ```

### Bước 3: Cập nhật Menu trong `index.html`
Thêm thẻ `<li>` vào sidebar:
```html
<li data-module="registrant">
    <i class="fa-solid fa-user-shield"></i> Registrant
    <span class="badge badge-get">GET</span>
</li>
```

## Lưu ý
- Luôn sử dụng hàm `apiRequest(method, endpoint, payload)` để hệ thống tự động xử lý Token và hiển thị kết quả lên Console.
- Sử dụng FontAwesome cho các icon để giao diện đồng bộ.
