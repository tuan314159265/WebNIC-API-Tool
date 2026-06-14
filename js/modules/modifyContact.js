import { apiRequest } from '../core/api-client.js';

export const ModifyContactModule = {
    render: () => {
        return `
            <div class="module-header">
                <h2><i class="fa-solid fa-user-pen"></i> Modify Contact</h2>
                <p>Cập nhật thông tin cho một Contact ID hiện có. Lưu ý: các tên miền đang dùng Contact ID này sẽ bị ảnh hưởng.</p>
            </div>
            <div class="card contact-form-card">
                <h3>Modify Contact (POST)</h3>
                <div class="form-grid">
                    <div class="form-section-title">Target Contact</div>
                    <div class="form-group floating full-width">
                        <input type="text" id="modifyContactId" value="" placeholder=" ">
                        <label>Contact ID to modify (e.g. WN964975T) *</label>
                    </div>

                    <div class="form-section-title">Thông tin cập nhật (Optional - Chỉ nhập các trường cần đổi)</div>

                    <div class="form-group floating">
                        <select id="m_category" class="floating-select">
                            <option value="" selected>-- Giữ nguyên --</option>
                            <option value="individual">Individual</option>
                            <option value="organization">Organization</option>
                        </select>
                        <label>Category</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="m_company" value="" placeholder=" ">
                        <label>Company / Organization</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="m_firstName" value="" placeholder=" ">
                        <label>First Name</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="m_lastName" value="" placeholder=" ">
                        <label>Last Name</label>
                    </div>

                    <div class="form-group floating">
                        <input type="email" id="m_email" value="" placeholder=" ">
                        <label>Email Address</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="m_phoneNumber" value="" placeholder=" ">
                        <label>Phone Number (+0.0)</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="m_faxNumber" value="" placeholder=" ">
                        <label>Fax Number</label>
                    </div>

                    <div class="form-group floating full-width">
                        <input type="text" id="m_address1" value="" placeholder=" ">
                        <label>Address Line 1</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="m_city" value="" placeholder=" ">
                        <label>City</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="m_state" value="" placeholder=" ">
                        <label>State</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="m_zip" value="" placeholder=" ">
                        <label>Zip Code</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="m_countryCode" value="" placeholder=" ">
                        <label>Country Code (ISO 2)</label>
                    </div>
                </div>

                <div class="form-actions">
                    <button class="btn btn-primary btn-large" id="btnModifyContact">
                        <i class="fa-solid fa-save"></i> Cập nhật Contact
                    </button>
                </div>
            </div>
        `;
    },
    init: () => {
        document.getElementById('btnModifyContact').addEventListener('click', async () => {
            const contactId = document.getElementById('modifyContactId').value.trim();
            if (!contactId) {
                alert('Missing Contact ID. Please enter a valid Contact ID before sending the request.');
                return;
            }

            const details = {
                "category": document.getElementById('m_category').value || undefined,
                "company": document.getElementById('m_company').value || undefined,
                "firstName": document.getElementById('m_firstName').value || undefined,
                "lastName": document.getElementById('m_lastName').value || undefined,
                "address1": document.getElementById('m_address1').value || undefined,
                "city": document.getElementById('m_city').value || undefined,
                "state": document.getElementById('m_state').value || undefined,
                "zip": document.getElementById('m_zip').value || undefined,
                "countryCode": document.getElementById('m_countryCode').value || undefined,
                "phoneNumber": document.getElementById('m_phoneNumber').value || undefined,
                "faxNumber": document.getElementById('m_faxNumber').value || undefined,
                "email": document.getElementById('m_email').value || undefined
            };

            const payload = {
                "contactId": contactId,
                "details": details
            };

            await apiRequest('POST', '/domain/v2/contact/modify', payload);
        });
    }
};
