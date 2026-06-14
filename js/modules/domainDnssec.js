import { apiRequest, validateRequiredFields } from '../core/api-client.js';

export const DomainDnssecModule = {
    render: () => {
        return `
            <div class="module-header">
                <h2><i class="fa-solid fa-shield-halved"></i> Domain DNSSEC</h2>
                <p>Quản lý cấu hình bảo mật DNSSEC cho tên miền.</p>
            </div>

            <div class="grid">
                <!-- Check DNSSEC Supported -->
                <div class="card" id="checkDnssec" data-section="checkDnssec">
                    <h3>Check DNSSEC Supported (GET)</h3>
                    <div class="form-group floating">
                        <input type="text" id="dnssecCheckDomain" value="example.com" placeholder=" ">
                        <label>Domain Name *</label>
                    </div>
                    <button class="btn btn-secondary" id="btnCheckDnssec">Check Support</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/dnssec/support</div>
                </div>

                <!-- Get DNSSEC Info -->
                <div class="card" id="getDnssec" data-section="getDnssec">
                    <h3>Get DNSSEC Info (GET)</h3>
                    <div class="form-group floating">
                        <input type="text" id="dnssecInfoDomain" value="example.com" placeholder=" ">
                        <label>Domain Name *</label>
                    </div>
                    <button class="btn btn-secondary" id="btnGetDnssec">Get Info</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/dnssec</div>
                </div>

                <!-- Update DNSSEC -->
                <div class="card full-width" id="updateDnssec" data-section="updateDnssec">
                    <h3>Update DNSSEC (POST)</h3>
                    <div class="form-grid">
                        <div class="form-group floating full-width">
                            <input type="text" id="dnssecUpdateDomain" value="example.com" placeholder=" ">
                            <label>Domain Name *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="dsKeyTag" value="268" placeholder=" ">
                            <label>Key Tag *</label>
                        </div>
                        <div class="form-group floating">
                            <select id="dsAlgorithm" class="floating-select">
                                <option value="3">3 - DSA/SHA-1</option>
                                <option value="5">5 - RSA/SHA-1</option>
                                <option value="7" selected>7 - RSASHA1-NSEC3-SHA1</option>
                                <option value="8">8 - RSA/SHA-256</option>
                                <option value="10">10 - RSA/SHA-512</option>
                                <option value="13">13 - ECDSA P-256/SHA-256</option>
                                <option value="14">14 - ECDSA P-384/SHA-384</option>
                                <option value="15">15 - Ed25519</option>
                            </select>
                            <label>Algorithm *</label>
                        </div>
                        <div class="form-group floating">
                            <select id="dsDigestType" class="floating-select">
                                <option value="1">1 - SHA-1</option>
                                <option value="2" selected>2 - SHA-256</option>
                                <option value="3">3 - GOST R</option>
                                <option value="4">4 - SHA-384</option>
                            </select>
                            <label>Digest Type *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="dsDigest" value="562276EDFA13217C4F50C3766D9CE876F79642D100CDA0DC97B06BAC5335A10F" placeholder=" ">
                            <label>Digest String *</label>
                        </div>
                    </div>
                    <button class="btn btn-primary" id="btnUpdateDnssec">Update DNSSEC</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/dnssec</div>
                    <div class="helper-text"><i class="fa-solid fa-circle-info"></i><span>Gửi 1 bản ghi DS Data mẫu</span></div>
                </div>

                <!-- Delete DNSSEC -->
                <div class="card" id="deleteDnssec" data-section="deleteDnssec">
                    <h3>Delete DNSSEC (DELETE)</h3>
                    <div class="form-group floating">
                        <input type="text" id="dnssecDeleteDomain" value="example.com" placeholder=" ">
                        <label>Domain Name *</label>
                    </div>
                    <button class="btn btn-danger" id="btnDeleteDnssec">Disable DNSSEC</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/dnssec</div>
                </div>
            </div>
        `;
    },
    init: () => {
        document.getElementById('btnCheckDnssec').addEventListener('click', async () => {
            if (!validateRequiredFields('checkDnssec')) return;
            const domain = document.getElementById('dnssecCheckDomain').value.trim();
            await apiRequest('GET', `/domain/v2/dnssec/support?domainName=${domain}`);
        });

        document.getElementById('btnGetDnssec').addEventListener('click', async () => {
            if (!validateRequiredFields('getDnssec')) return;
            const domain = document.getElementById('dnssecInfoDomain').value.trim();
            await apiRequest('GET', `/domain/v2/dnssec?domainName=${domain}`);
        });

        document.getElementById('btnUpdateDnssec').addEventListener('click', async () => {
            if (!validateRequiredFields('updateDnssec')) return;
            const domain = document.getElementById('dnssecUpdateDomain').value.trim();

            const payload = {
                dsDatas: [{
                    keyTag: document.getElementById('dsKeyTag').value.trim(),
                    algorithm: document.getElementById('dsAlgorithm').value,
                    digestType: document.getElementById('dsDigestType').value,
                    digest: document.getElementById('dsDigest').value.trim()
                }]
            };

            await apiRequest('POST', `/domain/v2/dnssec?domainName=${domain}`, payload);
        });

        document.getElementById('btnDeleteDnssec').addEventListener('click', async () => {
            if (!validateRequiredFields('deleteDnssec')) return;
            const domain = document.getElementById('dnssecDeleteDomain').value.trim();
            if(confirm(`Disable DNSSEC for ${domain}?`)) {
                await apiRequest('DELETE', `/domain/v2/dnssec?domainName=${domain}`);
            }
        });
    }
};
