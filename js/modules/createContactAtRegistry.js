import { apiRequest } from '../core/api-client.js';

export const CreateContactAtRegistryModule = {
    render: () => {
        return `
            <div class="module-header">
                <h2><i class="fa-solid fa-cloud-arrow-up"></i> Create Contact at Registry</h2>
                <p>Đẩy thông tin Contact hiện có lên Registry trực tiếp (Dành cho các TLD đặc thù như .VN, .CN, .US...).</p>
            </div>
            <div class="card contact-form-card">
                <h3>Create Contact at Registry (POST)</h3>
                <div class="form-grid">
                    <div class="form-section-title">Tham số bắt buộc</div>

                    <div class="form-group floating">
                        <input type="text" id="regExt" value="xyz" placeholder=" ">
                        <label>TLD Extension (e.g. vn, cn, us) *</label>
                    </div>

                    <div class="form-group floating">
                        <select id="regContactType" class="floating-select">
                            <option value="registrant" selected>Registrant</option>
                            <option value="administrator">Administrator</option>
                            <option value="technical">Technical</option>
                            <option value="billing">Billing</option>
                        </select>
                        <label>Contact Type *</label>
                    </div>

                    <div class="form-group floating">
                        <input type="text" id="regContactId" value="" placeholder=" ">
                        <label>Target Contact ID *</label>
                    </div>

                    <div class="form-group floating">
                        <select id="regAction" class="floating-select">
                            <option value="register" selected>Register</option>
                            <option value="transfer">Transfer</option>
                            <option value="trade">Trade</option>
                        </select>
                        <label>Domain Action *</label>
                    </div>
                </div>

                <div class="form-actions">
                    <button class="btn btn-primary btn-large" id="btnCreateAtRegistry">
                        <i class="fa-solid fa-share-from-square"></i> Push to Registry
                    </button>
                </div>
            </div>
        `;
    },
    init: () => {
        document.getElementById('btnCreateAtRegistry').addEventListener('click', async () => {
            const ext = document.getElementById('regExt').value.trim();
            const contactType = document.getElementById('regContactType').value;
            const contactId = document.getElementById('regContactId').value.trim();
            const action = document.getElementById('regAction').value;

            if (!ext || !contactId) {
                alert('Missing required fields. Please fill in all required fields before sending the request.');
                return;
            }

            const endpoint = `/domain/v2/contact/create/${ext}/${contactType}?contactId=${contactId}&action=${action}`;
            await apiRequest('POST', endpoint);
        });
    }
};
