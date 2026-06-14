import { apiRequest } from '../core/api-client.js';

export const DeleteContactModule = {
    render: () => {
        return `
            <div class="module-header">
                <h2><i class="fa-solid fa-user-minus"></i> Delete Contact</h2>
                <p>Xóa một Contact ID không còn sử dụng. Lưu ý: Thao tác sẽ thất bại nếu có bất kỳ tên miền nào đang gắn với Contact này.</p>
            </div>
            <div class="grid">
                <div class="card">
                    <h3>Delete Contact (DELETE)</h3>
                    <div class="form-group floating">
                        <input type="text" id="deleteContactId" value="" placeholder=" ">
                        <label>Target Contact ID (e.g. WN964974T) *</label>
                    </div>
                    <button class="btn btn-danger" id="btnDeleteContact">
                        <i class="fa-solid fa-trash-can"></i> Xóa Contact
                    </button>
                </div>

                <div class="card">
                    <h3>Quy tắc xóa</h3>
                    <ul>
                        <li>Contact phải không còn được gán cho bất kỳ tên miền nào (Glued Domain).</li>
                        <li>Thao tác này không thể hoàn tác.</li>
                        <li>Nếu xóa thành công, API sẽ trả về đúng ID của Contact đã xóa.</li>
                    </ul>
                </div>
            </div>
        `;
    },
    init: () => {
        document.getElementById('btnDeleteContact').addEventListener('click', async () => {
            const contactId = document.getElementById('deleteContactId').value.trim();
            if (!contactId) {
                alert('Missing Contact ID. Please enter a valid Contact ID before sending the request.');
                return;
            }

            if (confirm(`Are you sure you want to delete Contact ${contactId}?`)) {
                await apiRequest('DELETE', `/domain/v2/contact?contactId=${contactId}`);
            }
        });
    }
};
