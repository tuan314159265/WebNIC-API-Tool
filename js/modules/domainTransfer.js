import { apiRequest, validateRequiredFields } from '../core/api-client.js';

export const DomainTransferModule = {
    render: () => {
        return `
            <div class="module-header">
                <h2><i class="fa-solid fa-truck-fast"></i> Domain Transfer</h2>
                <p>Thực hiện và quản lý các giao dịch chuyển đổi nhà cung cấp (Transfer-In, Transfer-Away, Reseller Transfer).</p>
            </div>

            <div class="grid">
                <!-- Query Transfer Type -->
                <div class="card" id="queryType" data-section="queryType">
                    <h3>Query Transfer Type (GET)</h3>
                    <div class="form-group floating">
                        <input type="text" id="transQueryDomain" value="example.com" placeholder=" ">
                        <label>Domain Name *</label>
                    </div>
                    <button class="btn btn-secondary" id="btnQueryTransferType">Query Type</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/query-transfer-type</div>
                </div>

                <!-- Get Reseller Transfer Status -->
                <div class="card" id="resellerStatus" data-section="resellerStatus">
                    <h3>Get Reseller Transfer Status (GET)</h3>
                    <div class="form-group floating">
                        <input type="text" id="resellerStatusDomain" value="" placeholder=" ">
                        <label>Domain Name (or ID) *</label>
                    </div>
                    <div class="form-group floating">
                        <select id="resellerStatusType" class="floating-select">
                            <option value="domain">By Domain Name</option>
                            <option value="id">By ID</option>
                        </select>
                        <label>Query Type</label>
                    </div>
                    <button class="btn btn-secondary" id="btnGetResellerStatus">Get Status</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/reseller-transfer/status</div>
                </div>

                <!-- Submit Reseller Transfer -->
                <div class="card full-width" id="submitReseller" data-section="submitReseller">
                    <h3>Submit Reseller Transfer (POST)</h3>
                    <div class="form-grid">
                        <div class="form-group floating">
                            <input type="text" id="resellerTransDomain" value="" placeholder=" ">
                            <label>Domain Name *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="resellerTransUserId" value="" placeholder=" ">
                            <label>Registrant User ID *</label>
                        </div>
                        <div class="form-group floating">
                            <select id="resellerTransType" class="floating-select">
                                <option value="standard">Standard</option>
                                <option value="premium">Premium</option>
                            </select>
                            <label>Domain Type</label>
                        </div>
                    </div>
                    <button class="btn btn-primary" id="btnSubmitResellerTransfer">Submit Transfer</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/reseller-transfer</div>
                </div>

                <!-- Update Reseller Transfer Away Status -->
                <div class="card full-width" id="updateReseller" data-section="updateReseller">
                    <h3>Update Reseller Transfer Away Status (PUT)</h3>
                    <div class="form-grid">
                        <div class="form-group floating">
                            <input type="text" id="resellerUpdId" value="" placeholder=" ">
                            <label>Transfer ID *</label>
                        </div>
                        <div class="form-group floating">
                            <select id="resellerUpdApprove" class="floating-select">
                                <option value="true">Approve</option>
                                <option value="false">Reject</option>
                            </select>
                            <label>Approval Action *</label>
                        </div>
                        <div class="form-group floating full-width">
                            <input type="text" id="resellerUpdRemark" value="Approved by partner" placeholder=" ">
                            <label>Remarks *</label>
                        </div>
                    </div>
                    <button class="btn btn-primary" id="btnUpdateResellerTransfer">Update Status</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/reseller-transfer/status/{id}</div>
                </div>

                <!-- Submit Registrar Transfer In -->
                <div class="card full-width" id="submitRegistrar" data-section="submitRegistrar">
                    <h3>Submit Registrar Transfer In (POST)</h3>
                    <div class="form-grid-inner">
                        <div class="form-group floating">
                            <input type="text" id="regInDomain" value="" placeholder=" ">
                            <label>Domain Name *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="regInAuth" value="" placeholder=" ">
                            <label>Auth Code *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="regInUserId" value="" placeholder=" ">
                            <label>Registrant User ID *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="regInRegId" value="" placeholder=" ">
                            <label>Registrant Contact ID *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="regInAdminId" value="" placeholder=" ">
                            <label>Admin Contact ID *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="regInTechId" value="" placeholder=" ">
                            <label>Tech Contact ID *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="regInBillId" value="" placeholder=" ">
                            <label>Billing Contact ID *</label>
                        </div>
                        <div class="form-group floating">
                            <select id="regInProxy" class="floating-select">
                                <option value="false">False</option>
                                <option value="true">True</option>
                            </select>
                            <label>Subscribe Proxy *</label>
                        </div>
                    </div>
                    <button class="btn btn-primary" id="btnSubmitRegistrarTransfer">Submit Transfer In</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/transfer-in</div>
                </div>

                <!-- Get Registrar Transfer In Status -->
                <div class="card" id="getTransIn" data-section="getTransIn">
                    <h3>Get Registrar Transfer In Status (GET)</h3>
                    <div class="form-group floating">
                        <input type="text" id="transInStatusDomain" value="" placeholder=" ">
                        <label>Domain Name (or ID) *</label>
                    </div>
                    <div class="form-group floating">
                        <select id="transInStatusType" class="floating-select">
                            <option value="domain">By Domain Name</option>
                            <option value="id">By ID</option>
                        </select>
                        <label>Query Type</label>
                    </div>
                    <button class="btn btn-secondary" id="btnGetTransInStatus">Get Status</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/transfer-in/status</div>
                </div>

                <!-- Get Registrar Transfer Away Status -->
                <div class="card" id="getTransAway" data-section="getTransAway">
                    <h3>Get Registrar Transfer Away Status (GET)</h3>
                    <div class="form-group floating">
                        <input type="text" id="transAwayStatusDomain" value="" placeholder=" ">
                        <label>Domain Name (or ID) *</label>
                    </div>
                    <div class="form-group floating">
                        <select id="transAwayStatusType" class="floating-select">
                            <option value="domain">By Domain Name</option>
                            <option value="id">By ID</option>
                        </select>
                        <label>Query Type</label>
                    </div>
                    <button class="btn btn-secondary" id="btnGetTransAwayStatus">Get Status</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/transfer-away/status</div>
                </div>

                <!-- Update Registrar Transfer Away Status -->
                <div class="card full-width" id="updateRegistrar" data-section="updateRegistrar">
                    <h3>Update Registrar Transfer Away Status (PUT)</h3>
                    <div class="form-grid">
                        <div class="form-group floating">
                            <input type="text" id="regUpdId" value="" placeholder=" ">
                            <label>Transfer ID *</label>
                        </div>
                        <div class="form-group floating">
                            <select id="regUpdApprove" class="floating-select">
                                <option value="true">Approve</option>
                                <option value="false">Reject</option>
                            </select>
                            <label>Approval Action *</label>
                        </div>
                        <div class="form-group floating full-width">
                            <input type="text" id="regUpdRemark" value="Approved by partner" placeholder=" ">
                            <label>Remarks *</label>
                        </div>
                    </div>
                    <button class="btn btn-primary" id="btnUpdateRegistrarTransfer">Update Status</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/transfer-away/status/{id}</div>
                </div>
            </div>
        `;
    },
    init: () => {
        document.getElementById('btnQueryTransferType').addEventListener('click', async () => {
            if (!validateRequiredFields('queryType')) return;
            const domain = document.getElementById('transQueryDomain').value.trim();
            await apiRequest('GET', `/domain/v2/query-transfer-type?domainName=${domain}`);
        });

        document.getElementById('btnGetResellerStatus').addEventListener('click', async () => {
            if (!validateRequiredFields('resellerStatus')) return;
            const value = document.getElementById('resellerStatusDomain').value.trim();
            const type = document.getElementById('resellerStatusType').value;
            const endpoint = type === 'domain'
                ? `/domain/v2/reseller-transfer/status?domainName=${value}`
                : `/domain/v2/reseller-transfer/status/${value}`;
            await apiRequest('GET', endpoint);
        });

        document.getElementById('btnSubmitResellerTransfer').addEventListener('click', async () => {
            if (!validateRequiredFields('submitReseller')) return;
            const payload = {
                domainName: document.getElementById('resellerTransDomain').value.trim(),
                registrantUserId: document.getElementById('resellerTransUserId').value.trim(),
                domainType: document.getElementById('resellerTransType').value
            };
            await apiRequest('POST', '/domain/v2/reseller-transfer', payload);
        });

        document.getElementById('btnUpdateResellerTransfer').addEventListener('click', async () => {
            if (!validateRequiredFields('updateReseller')) return;
            const id = document.getElementById('resellerUpdId').value.trim();
            const payload = {
                approveType: 'partner',
                approve: document.getElementById('resellerUpdApprove').value === 'true',
                approveRemarks: document.getElementById('resellerUpdRemark').value.trim()
            };
            await apiRequest('PUT', `/domain/v2/reseller-transfer/status/${id}`, payload);
        });

        document.getElementById('btnSubmitRegistrarTransfer').addEventListener('click', async () => {
            if (!validateRequiredFields('submitRegistrar')) return;
            const payload = {
                domainName: document.getElementById('regInDomain').value.trim(),
                authInfo: document.getElementById('regInAuth').value.trim(),
                registrantUserId: document.getElementById('regInUserId').value.trim(),
                registrantContactId: document.getElementById('regInRegId').value.trim(),
                administratorContactId: document.getElementById('regInAdminId').value.trim(),
                technicalContactId: document.getElementById('regInTechId').value.trim(),
                billingContactId: document.getElementById('regInBillId').value.trim(),
                subscribeProxy: document.getElementById('regInProxy').value === 'true'
            };
            await apiRequest('POST', '/domain/v2/transfer-in', payload);
        });

        document.getElementById('btnGetTransInStatus').addEventListener('click', async () => {
            if (!validateRequiredFields('getTransIn')) return;
            const value = document.getElementById('transInStatusDomain').value.trim();
            const type = document.getElementById('transInStatusType').value;
            const endpoint = type === 'domain'
                ? `/domain/v2/transfer-in/status?domainName=${value}`
                : `/domain/v2/transfer-in/status/${value}`;
            await apiRequest('GET', endpoint);
        });

        document.getElementById('btnGetTransAwayStatus').addEventListener('click', async () => {
            if (!validateRequiredFields('getTransAway')) return;
            const value = document.getElementById('transAwayStatusDomain').value.trim();
            const type = document.getElementById('transAwayStatusType').value;
            const endpoint = type === 'domain'
                ? `/domain/v2/transfer-away/status?domainName=${value}`
                : `/domain/v2/transfer-away/status/${value}`;
            await apiRequest('GET', endpoint);
        });

        document.getElementById('btnUpdateRegistrarTransfer').addEventListener('click', async () => {
            if (!validateRequiredFields('updateRegistrar')) return;
            const id = document.getElementById('regUpdId').value.trim();
            const payload = {
                approveType: 'partner',
                approve: document.getElementById('regUpdApprove').value === 'true',
                approveRemarks: document.getElementById('regUpdRemark').value.trim()
            };
            await apiRequest('PUT', `/domain/v2/transfer-away/status/${id}`, payload);
        });
    }
};
