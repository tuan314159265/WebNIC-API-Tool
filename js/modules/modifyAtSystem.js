import { apiRequest } from '../core/api-client.js';

export const ModifyAtSystemModule = {
    render: () => {
        return `
            <div class="module-header">
                <h2><i class="fa-solid fa-database"></i> Modify at Local System</h2>
                <p>Cập nhật thông tin Contact <b>chỉ tại hệ thống WebNIC</b>. Thao tác này sẽ không đồng bộ lên Registry.</p>
            </div>
            <div class="card contact-form-card">
                <h3>Modify at Local System (POST)</h3>
                <div class="form-grid">
                    <div class="form-section-title">Target Contact</div>
                    <div class="form-group floating full-width">
                        <input type="text" id="sysContactId" value="" placeholder=" ">
                        <label>Contact ID to modify *</label>
                    </div>

                    <div class="form-section-title">Thông tin cập nhật (System Only)</div>

                    <div class="form-group floating">
                        <select id="sys_category" class="floating-select">
                            <option value="" selected>-- Giữ nguyên --</option>
                            <option value="Individual">Individual</option>
                            <option value="Organization">Organization</option>
                        </select>
                        <label>Category</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="sys_company" value="" placeholder=" ">
                        <label>Company / Organization</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="sys_firstName" value="" placeholder=" ">
                        <label>First Name</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="sys_lastName" value="" placeholder=" ">
                        <label>Last Name</label>
                    </div>

                    <div class="form-group floating">
                        <input type="email" id="sys_email" value="" placeholder=" ">
                        <label>Email Address</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="sys_phoneNumber" value="" placeholder=" ">
                        <label>Phone Number</label>
                    </div>

                    <div class="form-group floating full-width">
                        <input type="text" id="sys_address1" value="" placeholder=" ">
                        <label>Address Line 1</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="sys_city" value="" placeholder=" ">
                        <label>City</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="sys_state" value="" placeholder=" ">
                        <label>State</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="sys_zip" value="" placeholder=" ">
                        <label>Zip Code</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="sys_countryCode" value="" placeholder=" ">
                        <label>Country Code (ISO 2)</label>
                    </div>
                </div>

                <div class="form-actions">
                    <button class="btn btn-primary btn-large" id="btnModifyAtSystem">
                        <i class="fa-solid fa-server"></i> Update System Only
                    </button>
                </div>
            </div>
        `;
    },
    init: () => {
        document.getElementById('btnModifyAtSystem').addEventListener('click', async () => {
            const contactId = document.getElementById('sysContactId').value.trim();
            if (!contactId) {
                alert('Missing Contact ID. Please enter a valid Contact ID before sending the request.');
                return;
            }

            const details = {
                "category": document.getElementById('sys_category').value || undefined,
                "company": document.getElementById('sys_company').value || undefined,
                "firstName": document.getElementById('sys_firstName').value || undefined,
                "lastName": document.getElementById('sys_lastName').value || undefined,
                "address1": document.getElementById('sys_address1').value || undefined,
                "city": document.getElementById('sys_city').value || undefined,
                "state": document.getElementById('sys_state').value || undefined,
                "zip": document.getElementById('sys_zip').value || undefined,
                "countryCode": document.getElementById('sys_countryCode').value || undefined,
                "phoneNumber": document.getElementById('sys_phoneNumber').value || undefined,
                "email": document.getElementById('sys_email').value || undefined
            };

            const payload = {
                "contactId": contactId,
                "details": details
            };

            await apiRequest('POST', '/domain/v2/contact/modify-at-system', payload);
        });
    }
};
