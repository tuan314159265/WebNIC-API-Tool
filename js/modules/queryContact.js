import { apiRequest } from '../core/api-client.js';

export const QueryContactModule = {
    render: () => {
        return `
            <div class="module-header">
                <h2><i class="fa-solid fa-address-book"></i> Query Contact</h2>
                <p>Truy vấn thông tin chi tiết của một Contact Handle.</p>
            </div>
            <div class="grid">
                <div class="card">
                    <h3>Query Contact Info (GET)</h3>
                    <div class="form-group floating">
                        <input type="text" id="queryContactId" value="WN964975T" placeholder=" ">
                        <label>Target Contact ID (Required) *</label>
                    </div>
                    <button class="btn btn-secondary" id="btnQueryContact">
                        <i class="fa-solid fa-magnifying-glass"></i> Gửi GET Request
                    </button>
                </div>

                <div class="card">
                    <h3>Hướng dẫn</h3>
                    <p>Nhập mã <b>Contact ID</b> (ví dụ: WN964975T) để lấy toàn bộ thông tin chi tiết về chủ thể, địa chỉ và các trường custom fields đã đăng ký.</p>
                </div>
            </div>
        `;
    },
    init: () => {
        document.getElementById('btnQueryContact').addEventListener('click', async () => {
            const contactId = document.getElementById('queryContactId').value.trim();
            if (!contactId) {
                alert('Missing Contact ID. Please enter a valid Contact ID before sending the request.');
                return;
            }
            // Gọi API với query parameter contactId
            await apiRequest('GET', `/domain/v2/contact/query?contactId=${contactId}`);
        });
    }
};
