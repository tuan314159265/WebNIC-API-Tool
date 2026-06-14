import { apiRequest, validateRequiredFields } from '../core/api-client.js';

export const RegistrantModule = {
    render: () => {
        return `
            <div class="module-header">
                <h2><i class="fa-solid fa-user-shield"></i> Registrant Management</h2>
                <p>Quản lý tài khoản Registrant (Người đăng ký) và phân quyền quản lý tên miền.</p>
            </div>
            <div class="grid">
                <!-- Create Registrant -->
                <div class="card" id="create" data-section="create">
                    <h3>Create Registrant Account (POST)</h3>
                    <div class="form-group floating">
                        <input type="text" id="regUsername" value="user_test_2026" placeholder=" ">
                        <label>Desired Username (Min 10 chars) *</label>
                    </div>
                    <button class="btn btn-primary" id="btnCreateRegAccount">Create Account</button>
                    <div class="helper-text mt-10">Tên tài khoản phải từ 10 ký tự trở lên (bao gồm cả chữ và số).</div>
                </div>

                <!-- Get Registrant List -->
                <div class="card" id="list" data-section="list">
                    <h3>Get Registrant Account List (GET)</h3>
                    <div class="form-group floating">
                        <input type="text" id="searchRegUser" value="webni" placeholder=" ">
                        <label>Keyword search (Min 5 chars) *</label>
                    </div>
                    <button class="btn btn-secondary" id="btnGetRegList">Search List</button>
                </div>

                <!-- Send Login Info -->
                <div class="card" id="sendLogin" data-section="sendLogin">
                    <h3>Send Login Info (POST)</h3>
                    <div class="form-group floating">
                        <input type="text" id="loginRegistrantUserId" value="" placeholder=" ">
                        <label>Registrant User ID (e.g. REG1001) *</label>
                    </div>
                    <button class="btn btn-primary" id="btnSendLoginInfo">Send Email</button>
                    <div class="helper-text mt-10">Gửi thông tin đăng nhập tài khoản Registrant qua email.</div>
                </div>

                <!-- Update Registrant User by Domain List -->
                <div class="card full-width" id="batch" data-section="batch">
                    <h3>Update Registrant by Domain List (PUT)</h3>
                    <div class="form-grid">
                        <div class="form-group floating">
                            <input type="text" id="batchRegUsername" value="" placeholder=" ">
                            <label>Target Registrant Username *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="batchDomainList" value="domain1.com, domain2.com" placeholder=" ">
                            <label>Domain List (comma separated) *</label>
                        </div>
                    </div>
                    <button class="btn btn-primary" id="btnBatchUpdateReg">Update Batch</button>
                    <div class="helper-text mt-10"><b>Lưu ý:</b> Tài khoản được chọn sẽ có toàn quyền quản trị các tên miền trong danh sách.</div>
                </div>

                <!-- Modify Registrant Account (Single Domain Relocation) -->
                <div class="card full-width" id="modify" data-section="modify">
                    <h3>Modify Registrant Account (PUT)</h3>
                    <div class="form-grid">
                        <div class="form-group floating">
                            <input type="text" id="relocDomainName" value="" placeholder=" ">
                            <label>Domain Name *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="relocUsername" value="" placeholder=" ">
                            <label>New Registrant Username *</label>
                        </div>
                    </div>
                    <button class="btn btn-secondary" id="btnRelocDomain">Relocate Domain</button>
                    <div class="helper-text mt-10">Chuyển quyền quản lý 1 tên miền sang tài khoản khác.</div>
                </div>
            </div>
        `;
    },
    init: () => {
        // Create Account
        document.getElementById('btnCreateRegAccount').addEventListener('click', async () => {           if (!validateRequiredFields('create')) return;
            const username = document.getElementById('regUsername').value.trim();
            if (username.length < 10) {
                alert('Tên tài khoản phải dài ít nhất 10 ký tự nhé!');
                return;
            }
            await apiRequest('POST', `/domain/v2/registrant/create?username=${username}`);
        });

        // Get List
        document.getElementById('btnGetRegList').addEventListener('click', async () => {
            const keyword = document.getElementById('searchRegUser').value.trim();
            if (keyword.length < 5) {
                alert('Keyword phải dài ít nhất 5 ký tự!');
                return;
            }
            await apiRequest('GET', `/domain/v2/registrant/list?username=${keyword}`);
        });

        // Send Login Info
        document.getElementById('btnSendLoginInfo').addEventListener('click', async () => {
            const userId = document.getElementById('loginRegistrantUserId').value.trim();
            if (!userId) {
                alert('Vui lòng nhập Registrant User ID!');
                return;
            }
            await apiRequest('POST', `/domain/v2/registrant/send-login?registrantUserId=${userId}`);
        });

        // Batch Update
        document.getElementById('btnBatchUpdateReg').addEventListener('click', async () => {
            const username = document.getElementById('batchRegUsername').value.trim();
            const domains = document.getElementById('batchDomainList').value.split(',').map(d => d.trim()).filter(d => d !== "");

            if (!username || domains.length === 0) {
                alert('Vui lòng nhập Username và danh sách tên miền!');
                return;
            }

            const payload = {
                username: username,
                domainList: domains
            };
            await apiRequest('PUT', '/domain/v2/domain-list/registrant', payload);
        });

        // Relocate Single Domain
        document.getElementById('btnRelocDomain').addEventListener('click', async () => {
            const domain = document.getElementById('relocDomainName').value.trim();
            const username = document.getElementById('relocUsername').value.trim();

            if (!domain || !username) {
                alert('Vui lòng nhập đầy đủ thông tin!');
                return;
            }

            await apiRequest('PUT', `/domain/v2/registrant-account?domainName=${domain}&registrantUsername=${username}`);
        });
    }
};
