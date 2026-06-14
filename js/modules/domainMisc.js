import { apiRequest, validateRequiredFields } from '../core/api-client.js';

export const DomainMiscModule = {
    render: () => {
        return `
            <div class="module-header">
                <h2><i class="fa-solid fa-layer-group"></i> Miscellaneous Domain Operations</h2>
                <p>Quản lý các nghiệp vụ phụ trợ: Đơn hàng Pending, Bulk Request, Nhật ký thao tác, và các chương trình đặc biệt.</p>
            </div>

            <div class="grid">
                <!-- Group: Pending Order & Logs -->
                <div class="card" id="pendingInfo" data-section="pendingInfo">
                    <h3>Get Pending Order Info (GET)</h3>
                    <div class="form-group floating">
                        <input type="text" id="pendingOrderId" value="" placeholder=" ">
                        <label>Pending Order ID *</label>
                    </div>
                    <button class="btn btn-secondary" id="btnGetPendingInfo">Fetch Info</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/order/info</div>
                </div>

                <div class="card" id="actionLog" data-section="actionLog">
                    <h3>Get Domain Action Log Info (GET)</h3>
                    <div class="form-group floating">
                        <input type="text" id="traceId" value="" placeholder=" ">
                        <label>Trace ID *</label>
                    </div>
                    <button class="btn btn-secondary" id="btnGetActionLog">Fetch Logs</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/log/info</div>
                </div>

                <!-- Group: Registry Programs & Special Domains -->
                <div class="card" id="bundleHk" data-section="bundleHk">
                    <h3>Bundle HK Domain (POST)</h3>
                    <div class="form-group floating">
                        <input type="text" id="bundleHkDomain" value="" placeholder=" ">
                        <label>Domain Name *</label>
                    </div>
                    <button class="btn btn-primary" id="btnBundleHk">Bundle Now</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/bundle/hk</div>
                </div>

                <div class="card" id="checkTwFree" data-section="checkTwFree">
                    <h3>Check Free TW Domain Eligibility (POST)</h3>
                    <div class="form-group floating">
                        <input type="text" id="twDomain" value="" placeholder=" ">
                        <label>Domain Name *</label>
                    </div>
                    <button class="btn btn-primary" id="btnCheckTwFree">Check Eligibility</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/domain/check-free-tw-domain</div>
                </div>

                <div class="card" id="domainBroker" data-section="domainBroker">
                    <h3>Initiate Domain Broker (POST)</h3>
                    <div class="form-group floating">
                        <input type="text" id="brokerDomain" value="" placeholder=" ">
                        <label>Domain Name *</label>
                    </div>
                    <button class="btn btn-primary" id="btnInitBroker">Initiate Broker</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/domain/broker/initiate</div>
                </div>

                <div class="card" id="secondhandDomain" data-section="secondhandDomain">
                    <h3>Insert Secondhand Domain (POST)</h3>
                    <div class="form-group floating">
                        <input type="text" id="secondhandName" value="" placeholder=" ">
                        <label>Domain Name *</label>
                    </div>
                    <button class="btn btn-primary" id="btnInsertSecondhand">Insert Secondhand</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/secondhand/insert</div>
                </div>

                <!-- Group: Bulk Requests -->
                <div class="card full-width" id="bulkReg" data-section="bulkReg">
                    <h3>Bulk Domain Registration (POST)</h3>
                    <div class="form-grid">
                        <div class="form-group floating">
                            <input type="text" id="bulkRegDomain1" value="testbulk1.com" placeholder=" ">
                            <label>Domain 1 *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="bulkRegDomain2" value="testbulk2.com" placeholder=" ">
                            <label>Domain 2 *</label>
                        </div>
                    </div>
                    <button class="btn btn-primary" id="btnBulkReg">Submit Bulk Reg</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/bulk/register</div>
                    <div class="helper-text"><i class="fa-solid fa-circle-info"></i><span>Demo gửi 2 tên miền với cấu hình Contact ID mặc định</span></div>
                </div>

                <div class="card" id="bulkRenew" data-section="bulkRenew">
                    <h3>Bulk Domain Renewal (POST)</h3>
                    <div class="form-group floating">
                        <input type="text" id="bulkRenewDomains" value="test1.com, test2.com" placeholder=" ">
                        <label>Domains (comma separated) *</label>
                    </div>
                    <button class="btn btn-primary" id="btnBulkRenew">Submit Bulk Renew</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/bulk/renew</div>
                </div>

                <div class="card" id="bulkContact" data-section="bulkContact">
                    <h3>Bulk Replace Contact (POST)</h3>
                    <div class="form-group floating">
                        <input type="text" id="bulkContactDomains" value="test1.com, test2.com" placeholder=" ">
                        <label>Domains (comma separated) *</label>
                    </div>
                    <button class="btn btn-primary" id="btnBulkContact">Submit Bulk Replace</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/bulk/contact/replace</div>
                </div>

                <div class="card" id="bulkOverview" data-section="bulkOverview">
                    <h3>Get Bulk Report Overview (GET)</h3>
                    <div class="form-group floating">
                        <input type="text" id="bulkTaskId" value="" placeholder=" ">
                        <label>Task ID *</label>
                    </div>
                    <button class="btn btn-secondary" id="btnBulkOverview">Fetch Overview</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/bulk/report</div>
                </div>

                <div class="card" id="bulkDetails" data-section="bulkDetails">
                    <h3>Get Bulk Report Details (POST)</h3>
                    <div class="form-group floating">
                        <input type="text" id="bulkDetailTaskId" value="" placeholder=" ">
                        <label>Task ID *</label>
                    </div>
                    <button class="btn btn-primary" id="btnBulkDetails">Fetch Details</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/bulk/report/details</div>
                </div>
            </div>
        `;
    },
    init: () => {
        document.getElementById('btnGetPendingInfo').addEventListener('click', async () => {
            if (!validateRequiredFields('pendingInfo')) return;
            const id = document.getElementById('pendingOrderId').value.trim();
            await apiRequest('GET', `/domain/v2/order/info?id=${id}`);
        });

        document.getElementById('btnGetActionLog').addEventListener('click', async () => {
            if (!validateRequiredFields('actionLog')) return;
            const traceId = document.getElementById('traceId').value.trim();
            await apiRequest('GET', `/domain/v2/log/info?traceId=${traceId}`);
        });

        document.getElementById('btnBundleHk').addEventListener('click', async () => {
            if (!validateRequiredFields('bundleHk')) return;
            const domain = document.getElementById('bundleHkDomain').value.trim();
            await apiRequest('POST', `/domain/v2/bundle/hk`, { domainName: domain });
        });

        document.getElementById('btnCheckTwFree').addEventListener('click', async () => {
            if (!validateRequiredFields('checkTwFree')) return;
            const domain = document.getElementById('twDomain').value.trim();
            await apiRequest('POST', `/domain/v2/domain/check-free-tw-domain`, { domainName: domain });
        });

        document.getElementById('btnInitBroker').addEventListener('click', async () => {
            if (!validateRequiredFields('domainBroker')) return;
            const domain = document.getElementById('brokerDomain').value.trim();
            await apiRequest('POST', `/domain/v2/domain/broker/initiate`, { domainName: domain });
        });

        document.getElementById('btnInsertSecondhand').addEventListener('click', async () => {
            if (!validateRequiredFields('secondhandDomain')) return;
            const domain = document.getElementById('secondhandName').value.trim();
            await apiRequest('POST', `/domain/v2/secondhand/insert`, { domainName: domain });
        });

        document.getElementById('btnBulkReg').addEventListener('click', async () => {
            if (!validateRequiredFields('bulkReg')) return;
            const domain1 = document.getElementById('bulkRegDomain1').value.trim();
            const domain2 = document.getElementById('bulkRegDomain2').value.trim();

            const payload = {
                domainRegistrationList: [
                    {
                        domainName: domain1,
                        term: 1,
                        nameservers: ["ns1.webnic.cc", "ns2.webnic.cc"],
                        registrantContactId: "WNC969630T",
                        administratorContactId: "WNC969630T",
                        technicalContactId: "WNC969630T",
                        billingContactId: "WNC969630T",
                        registrantUserId: "REG100015"
                    },
                    {
                        domainName: domain2,
                        term: 1,
                        nameservers: ["ns1.webnic.cc", "ns2.webnic.cc"],
                        registrantContactId: "WNC969630T",
                        administratorContactId: "WNC969630T",
                        technicalContactId: "WNC969630T",
                        billingContactId: "WNC969630T",
                        registrantUserId: "REG100015"
                    }
                ]
            };
            await apiRequest('POST', `/domain/v2/bulk/register`, payload);
        });

        document.getElementById('btnBulkRenew').addEventListener('click', async () => {
            if (!validateRequiredFields('bulkRenew')) return;
            const domains = document.getElementById('bulkRenewDomains').value.split(',').map(d => d.trim()).filter(Boolean);

            // Dummy logic for bulk renew payload
            const payload = {
                domainList: domains.map(d => ({ domainName: d, term: 1 }))
            };
            await apiRequest('POST', `/domain/v2/bulk/renew`, payload);
        });

        document.getElementById('btnBulkContact').addEventListener('click', async () => {
            if (!validateRequiredFields('bulkContact')) return;
            const domains = document.getElementById('bulkContactDomains').value.split(',').map(d => d.trim()).filter(Boolean);

            // Dummy logic for bulk replace contact
            const payload = {
                domainList: domains,
                contacts: {
                    registrantContactId: "WNC969630T"
                }
            };
            await apiRequest('POST', `/domain/v2/bulk/contact/replace`, payload);
        });

        document.getElementById('btnBulkOverview').addEventListener('click', async () => {
            if (!validateRequiredFields('bulkOverview')) return;
            const taskId = document.getElementById('bulkTaskId').value.trim();
            await apiRequest('GET', `/domain/v2/bulk/report?taskId=${taskId}`);
        });

        document.getElementById('btnBulkDetails').addEventListener('click', async () => {
            if (!validateRequiredFields('bulkDetails')) return;
            const taskId = document.getElementById('bulkDetailTaskId').value.trim();
            await apiRequest('POST', `/domain/v2/bulk/report/details`, { taskId: taskId });
        });
    }
};
