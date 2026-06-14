import { apiRequest, validateRequiredFields } from '../core/api-client.js';

export const DomainRegisterModule = {
    render: () => {
        return `
            <div class="module-header">
                <h2><i class="fa-solid fa-cart-shopping"></i> Register Domain</h2>
                <p>Thực hiện lệnh đăng ký tên miền mới với đầy đủ các cấu hình nâng cao.</p>
            </div>

            <div class="grid">
                <div class="card full-width" id="register" data-section="register">
                    <h3>Register Domain (POST)</h3>

                    <!-- Nhóm 1: Cơ bản -->
                    <div class="form-section-title">1. Thông tin Cơ bản</div>
                    <div class="form-grid-inner">
                        <div class="form-group floating">
                            <input type="text" id="regDomain" value="test-2026.com" placeholder=" ">
                            <label>Domain Name *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="number" id="regTerm" value="1" min="1" max="10" placeholder=" ">
                            <label>Term (Years) *</label>
                        </div>
                        <div class="form-group floating">
                            <select id="regDomainType" class="floating-select">
                                <option value="standard" selected>Standard</option>
                                <option value="premium">Premium</option>
                                <option value="rereg">Rereg Domain</option>
                            </select>
                            <label>Domain Type</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="regLang" value="eng" placeholder=" ">
                            <label>Language (IDN Short Code)</label>
                        </div>
                    </div>

                    <!-- Nhóm 2: Kỹ thuật (DNS) -->
                    <div class="form-section-title">2. Cấu hình DNS</div>
                    <div class="form-group floating full-width">
                        <input type="text" id="regNameservers" value="ns1.web.cc, ns2.web.cc" placeholder=" ">
                        <label>Nameservers (comma separated, min 2) *</label>
                    </div>

                    <!-- Nhóm 3: Thông tin Liên hệ (Contacts) -->
                    <div class="form-section-title">3. Danh bạ Liên hệ (Contact IDs)</div>
                    <div class="form-grid-inner">
                        <div class="form-group floating">
                            <input type="text" id="regRegistrantId" value="WNC969630T" placeholder=" ">
                            <label>Registrant Contact ID *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="regAdminId" value="WNC969630T" placeholder=" ">
                            <label>Admin Contact ID *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="regTechId" value="WNC969630T" placeholder=" ">
                            <label>Technical Contact ID *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="regBillingId" value="WNC969630T" placeholder=" ">
                            <label>Billing Contact ID *</label>
                        </div>
                        <div class="form-group floating full-width">
                            <input type="text" id="regUserId" value="REG100015" placeholder=" ">
                            <label>Registrant Account User ID *</label>
                        </div>
                    </div>

                    <!-- Nhóm 4: Tiện ích mở rộng (Addons) -->
                    <div class="form-section-title">4. Tiện ích bổ sung (Addons - Tùy chọn)</div>
                    <div class="form-grid-inner">
                        <div class="form-group floating">
                            <select id="regProxy" class="floating-select">
                                <option value="" selected>-- Không dùng --</option>
                                <option value="true">Bật (Enable)</option>
                                <option value="false">Tắt (Disable)</option>
                            </select>
                            <label>Proxy Service</label>
                        </div>
                        <div class="form-group floating">
                            <select id="regWhoisPrivacy" class="floating-select">
                                <option value="" selected>-- Không dùng --</option>
                                <option value="true">Bật (Enable)</option>
                                <option value="false">Tắt (Disable)</option>
                            </select>
                            <label>WHOIS Privacy</label>
                        </div>
                    </div>

                    <div class="form-actions">
                        <button class="btn btn-primary btn-large" id="btnRegister">
                            <i class="fa-solid fa-paper-plane"></i> Submit Registration
                        </button>
                    </div>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/register</div>
                </div>
            </div>
        `;
    },
    init: () => {
        document.getElementById('btnRegister').addEventListener('click', async () => {
            if (!validateRequiredFields('register')) return;

            // Xử lý mảng Nameservers
            const nsString = document.getElementById('regNameservers').value;
            const nsList = nsString ? nsString.split(',').map(s => s.trim()).filter(s => s) : [];

            const payload = {
                domainName: document.getElementById('regDomain').value.trim(),
                term: parseInt(document.getElementById('regTerm').value),
                domainType: document.getElementById('regDomainType').value,
                lang: document.getElementById('regLang').value.trim() || undefined,
                nameservers: nsList,
                registrantContactId: document.getElementById('regRegistrantId').value.trim(),
                administratorContactId: document.getElementById('regAdminId').value.trim(),
                technicalContactId: document.getElementById('regTechId').value.trim(),
                billingContactId: document.getElementById('regBillingId').value.trim(),
                registrantUserId: document.getElementById('regUserId').value.trim()
            };

            // Xử lý Addons (optional)
            const proxy = document.getElementById('regProxy').value;
            const whois = document.getElementById('regWhoisPrivacy').value;

            if (proxy || whois) {
                payload.addons = {};
                if (proxy) payload.addons.proxy = proxy === 'true';
                if (whois) payload.addons.whoisPrivacy = whois === 'true';
            }

            await apiRequest('POST', '/domain/v2/register', payload);
        });
    }
};
