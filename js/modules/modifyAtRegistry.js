import { apiRequest } from '../core/api-client.js';

export const ModifyAtRegistryModule = {
    render: () => {
        return `
            <div class="module-header">
                <h2><i class="fa-solid fa-cloud-bolt"></i> Modify at Registry</h2>
                <p>Cập nhật thông tin Contact <b>trực tiếp lên Registry</b>. Thao tác này thường dùng để sửa lỗi đồng bộ thông tin chủ thể.</p>
            </div>
            <div class="card contact-form-card">
                <h3>Modify at Registry (POST)</h3>
                <div class="form-grid">
                    <div class="form-section-title">Target Contact</div>
                    <div class="form-group floating full-width">
                        <input type="text" id="regModContactId" value="" placeholder=" ">
                        <label>Contact ID to modify *</label>
                    </div>

                    <div class="form-section-title">Thông tin cập nhật (Sync to Registry)</div>

                    <div class="form-group floating">
                        <select id="regMod_category" class="floating-select">
                            <option value="" selected>-- Giữ nguyên --</option>
                            <option value="Individual">Individual</option>
                            <option value="Organization">Organization</option>
                        </select>
                        <label>Category</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="regMod_company" value="" placeholder=" ">
                        <label>Company / Organization</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="regMod_firstName" value="" placeholder=" ">
                        <label>First Name</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="regMod_lastName" value="" placeholder=" ">
                        <label>Last Name</label>
                    </div>

                    <div class="form-group floating">
                        <input type="email" id="regMod_email" value="" placeholder=" ">
                        <label>Email Address</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="regMod_phoneNumber" value="" placeholder=" ">
                        <label>Phone Number</label>
                    </div>

                    <div class="form-group floating full-width">
                        <input type="text" id="regMod_address1" value="" placeholder=" ">
                        <label>Address Line 1</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="regMod_city" value="" placeholder=" ">
                        <label>City</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="regMod_state" value="" placeholder=" ">
                        <label>State</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="regMod_zip" value="" placeholder=" ">
                        <label>Zip Code</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="regMod_countryCode" value="" placeholder=" ">
                        <label>Country Code (ISO 2)</label>
                    </div>
                </div>

                <div class="form-actions">
                    <button class="btn btn-primary btn-large" id="btnModifyAtRegistry">
                        <i class="fa-solid fa-cloud-arrow-up"></i> Sync to Registry
                    </button>
                </div>
            </div>
        `;
    },
    init: () => {
        document.getElementById('btnModifyAtRegistry').addEventListener('click', async () => {
            const contactId = document.getElementById('regModContactId').value.trim();
            if (!contactId) {
                alert('Missing Contact ID. Please enter a valid Contact ID before sending the request.');
                return;
            }

            const details = {
                "category": document.getElementById('regMod_category').value || undefined,
                "company": document.getElementById('regMod_company').value || undefined,
                "firstName": document.getElementById('regMod_firstName').value || undefined,
                "lastName": document.getElementById('regMod_lastName').value || undefined,
                "address1": document.getElementById('regMod_address1').value || undefined,
                "city": document.getElementById('regMod_city').value || undefined,
                "state": document.getElementById('regMod_state').value || undefined,
                "zip": document.getElementById('regMod_zip').value || undefined,
                "countryCode": document.getElementById('regMod_countryCode').value || undefined,
                "phoneNumber": document.getElementById('regMod_phoneNumber').value || undefined,
                "email": document.getElementById('regMod_email').value || undefined
            };

            const payload = {
                "contactId": contactId,
                "details": details
            };

            await apiRequest('POST', '/domain/v2/contact/modify-at-registry', payload);
        });
    }
};
