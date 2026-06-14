import { apiRequest } from '../core/api-client.js';

export const ContactModule = {
    render: () => {
        return `
            <div class="module-header">
                <h2><i class="fa-solid fa-address-book"></i> Quản lý Contact</h2>
                <p>Cung cấp đầy đủ thông tin định danh (Required/Optional) theo chuẩn WebNIC.</p>
            </div>
            <div class="card contact-form-card">
                <h3>Create Contact (POST)</h3>
                <div class="form-grid">
                    <!-- Basic Information -->
                    <div class="form-section-title">Thông tin cơ bản</div>

                    <div class="form-group floating">
                        <select id="category" class="floating-select">
                            <option value="individual" selected>Individual</option>
                            <option value="organization">Organization</option>
                        </select>
                        <label>Category *</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="company" value="Tuan Tran Personal" placeholder=" ">
                        <label>Company / Organization Name *</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="firstName" value="Tuan" placeholder=" ">
                        <label>First Name *</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="lastName" value="Tran" placeholder=" ">
                        <label>Last Name *</label>
                    </div>

                    <div class="form-group floating">
                        <input type="email" id="email" value="tuan.tran@example.com" placeholder=" ">
                        <label>Email Address *</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="phoneNumber" value="+84.901234567" placeholder=" ">
                        <label>Phone Number (+0.0) *</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="faxNumber" value="" placeholder=" ">
                        <label>Fax Number (Optional)</label>
                    </div>

                    <!-- Address Information -->
                    <div class="form-section-title">Địa chỉ liên hệ</div>

                    <div class="form-group floating full-width">
                        <input type="text" id="address1" value="123 Quan 1" placeholder=" ">
                        <label>Address Line 1 *</label>
                    </div>

                    <div class="form-group floating full-width">
                        <input type="text" id="address2" value="" placeholder=" ">
                        <label>Address Line 2 (Optional)</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="city" value="Ho Chi Minh" placeholder=" ">
                        <label>City *</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="state" value="Ho Chi Minh" placeholder=" ">
                        <label>State *</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="zip" value="70000" placeholder=" ">
                        <label>Zip Code *</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="countryCode" value="VN" placeholder=" ">
                        <label>Country Code (ISO 2) *</label>
                    </div>

                    <!-- Custom Fields Logic -->
                    <div class="form-section-title">Custom Fields (Phụ thuộc vào Category)</div>

                    <!-- Individual Section -->
                    <div id="section-individual" class="form-grid-inner full-width">
                        <div class="form-group floating">
                            <input type="text" id="idNumber" value="123456789" placeholder=" ">
                            <label>Identification Number</label>
                        </div>
                        <div class="form-group floating">
                            <input type="date" id="dob" value="2000-01-01" placeholder=" ">
                            <label>Date of Birth</label>
                        </div>
                        <div class="form-group floating">
                            <select id="gender" class="floating-select">
                                <option value="MALE" selected>MALE</option>
                                <option value="FEMALE">FEMALE</option>
                            </select>
                            <label>Gender</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="individualType" value="TWJMTX" placeholder=" ">
                            <label>Individual Type</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="nexus" value="C12" placeholder=" ">
                            <label>Nexus</label>
                        </div>
                    </div>

                    <!-- Organization Section (Hidden by default) -->
                    <div id="section-organization" class="form-grid-inner full-width hidden">
                        <div class="form-group floating">
                            <select id="organizationType" class="floating-select">
                                <option value="OTA000005">Business (OTA000005)</option>
                                <option value="OTA000003">Company (OTA000003)</option>
                                <option value="OTA000025">Non Profit Organization (OTA000025)</option>
                                <option value="OTA000006">Education (OTA000006)</option>
                                <option value="OTA000012">Legal Professional (OTA000012)</option>
                                <option value="OTA000032">Others (OTA000032)</option>
                                <option value="ORG">Organization Code Certificate (ORG)</option>
                                <option value="YYZZ">China Business License (YYZZ)</option>
                                <option value="TYDM">Certificate for Uniform Social Credit Code (TYDM)</option>
                            </select>
                            <label>Organization Type</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="organizationRegistrationNumber" value="1111111" placeholder=" ">
                            <label>Org Registration Number</label>
                        </div>
                    </div>
                </div>

                <div class="form-actions">
                    <button class="btn btn-primary btn-large" id="btnCreateContact">
                        <i class="fa-solid fa-paper-plane"></i> Gửi POST Request (Create Contact)
                    </button>
                </div>
            </div>
        `;
    },
    init: () => {
        const categorySelect = document.getElementById('category');
        const sectionInd = document.getElementById('section-individual');
        const sectionOrg = document.getElementById('section-organization');

        // Lắng nghe sự kiện đổi Category để hiện trường tương ứng
        categorySelect.addEventListener('change', (e) => {
            if (e.target.value === 'individual') {
                sectionInd.classList.remove('hidden');
                sectionOrg.classList.add('hidden');
            } else {
                sectionInd.classList.add('hidden');
                sectionOrg.classList.remove('hidden');
            }
        });

        document.getElementById('btnCreateContact').addEventListener('click', async () => {
            const category = categorySelect.value;
            let customFields = {};

            if (category === 'individual') {
                customFields = {
                    "identificationNumber": document.getElementById('idNumber').value,
                    "dateOfBirth": document.getElementById('dob').value,
                    "gender": document.getElementById('gender').value.toLowerCase(), // API thường dùng chữ thường
                    "individualType": document.getElementById('individualType').value,
                    "nexus": document.getElementById('nexus').value
                };
            } else {
                customFields = {
                    "organizationType": document.getElementById('organizationType').value,
                    "organizationRegistrationNumber": document.getElementById('organizationRegistrationNumber').value
                };
            }

            const payload = {
                "registrant": {
                    "category": category,
                    "company": document.getElementById('company').value,
                    "firstName": document.getElementById('firstName').value,
                    "lastName": document.getElementById('lastName').value,
                    "address1": document.getElementById('address1').value,
                    // "address2": document.getElementById('address2').value.trim() || remove("address2"),
                    "address2": document.getElementById('address2').value || null,
                    "city": document.getElementById('city').value,
                    "city": document.getElementById('city').value,
                    "state": document.getElementById('state').value,
                    "countryCode": document.getElementById('countryCode').value,
                    "zip": document.getElementById('zip').value,
                    "phoneNumber": document.getElementById('phoneNumber').value,
                    "faxNumber": document.getElementById('faxNumber').value || null,
                    "email": document.getElementById('email').value,
                    "customFields": customFields
                }
            };
            await apiRequest('POST', '/domain/v2/contact/create', payload);
        });
    }
};
