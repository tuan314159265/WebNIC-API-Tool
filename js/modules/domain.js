import { apiRequest, validateRequiredFields } from '../core/api-client.js';

export const DomainModule = {
    render: () => {
        return `
            <div class="module-header">
                <h2><i class="fa-solid fa-globe"></i> Domain Operations</h2>
                <p>Quản lý vòng đời tên miền, cấu hình DNS và bảo mật theo chuẩn WebNIC.</p>
            </div>

            <div class="grid">
                <!-- Group 1: Search & Stats -->
                <div class="card" id="checkPattern" data-section="checkPattern">
                    <h3>Check Domain Pattern (GET)</h3>
                    <div class="form-group floating">
                        <input type="text" id="patternDomain" value="example.com" placeholder=" ">
                        <label>Domain Name *</label>
                    </div>
                    <button class="btn btn-secondary" id="btnCheckPattern">Check Pattern</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/domain/check-pattern</div>
                </div>

                <div class="card" id="query" data-section="query">
                    <h3>Query Domain (GET)</h3>
                    <div class="form-group floating">
                        <input type="text" id="queryDomain" value="example.com" placeholder=" ">
                        <label>Domain Name *</label>
                    </div>
                    <div class="form-group floating">
                        <input type="text" id="queryRescode" value="" placeholder=" ">
                        <label>Reseller Code (Optional)</label>
                    </div>
                    <button class="btn btn-secondary" id="btnQueryDomain">Query</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/query</div>
                </div>

                <div class="card" id="count" data-section="count">
                    <h3>Count Total Domains (GET)</h3>
                    <p>Đếm tổng số lượng tên miền trong hệ thống.</p>
                    <button class="btn btn-secondary" id="btnCountDomains">Count Now</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/domain/count</div>
                </div>

                <div class="card" id="info" data-section="info">
                    <h3>Get Domain Info (GET)</h3>
                    <div class="form-group floating">
                        <input type="text" id="infoDomain" value="example.com" placeholder=" ">
                        <label>Domain Name *</label>
                    </div>
                    <button class="btn btn-secondary" id="btnGetInfo">Get Details</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/domain/info</div>
                </div>

                <div class="card" id="whois" data-section="whois">
                    <h3>Universal WHOIS (GET)</h3>
                    <div class="form-group floating">
                        <input type="text" id="whoisDomain" value="example.com" placeholder=" ">
                        <label>Domain Name *</label>
                    </div>
                    <button class="btn btn-secondary" id="btnGetWhois">Lookup WHOIS</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/whois</div>
                </div>

                <!-- Group 2: Status & Security -->
                <div class="card" id="updateStatus" data-section="updateStatus">
                    <h3>Update Domain Status (PUT)</h3>
                    <div class="form-grid">
                        <div class="form-group floating">
                            <input type="text" id="statusDomain" value="" placeholder=" ">
                            <label>Domain Name *</label>
                        </div>
                        <div class="form-group floating">
                            <select id="newStatus" class="floating-select">
                                <option value="active">Active (ok)</option>
                                <option value="transfer_protected">Transfer Protected</option>
                                <option value="name_protected">Name Protected</option>
                            </select>
                            <label>New Status *</label>
                        </div>
                    </div>
                    <button class="btn btn-primary" id="btnUpdateStatus">Update Status</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/status</div>
                </div>

                <div class="card" id="defaultNs" data-section="defaultNs">
                    <h3>WebNIC Default NS (GET)</h3>
                    <p>Lấy danh sách Nameservers mặc định của WebNIC.</p>
                    <button class="btn btn-secondary" id="btnGetDefaultNs">Fetch NS</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/dns/default</div>
                </div>

                <div class="card" id="updateNs" data-section="updateNs">
                    <h3>Update Nameservers (PUT)</h3>
                    <div class="form-grid">
                        <div class="form-group floating full-width">
                            <input type="text" id="nsDomain" value="" placeholder=" ">
                            <label>Domain Name *</label>
                        </div>
                        <div class="form-group floating full-width">
                            <input type="text" id="nsList" value="ns1.web.cc, ns2.web.cc" placeholder=" ">
                            <label>Nameservers (comma separated) *</label>
                        </div>
                    </div>
                    <button class="btn btn-primary" id="btnUpdateNs">Update DNS</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/dns</div>
                </div>

                <div class="card" id="toggleWhois" data-section="toggleWhois">
                    <h3>Toggle WHOIS Privacy (PUT)</h3>
                    <div class="form-grid">
                        <div class="form-group floating">
                            <input type="text" id="twDomain" value="" placeholder=" ">
                            <label>Domain Name *</label>
                        </div>
                        <div class="form-group floating">
                            <select id="twActive" class="floating-select">
                                <option value="true">Enable Privacy</option>
                                <option value="false">Disable Privacy</option>
                            </select>
                            <label>Action *</label>
                        </div>
                    </div>
                    <button class="btn btn-primary" id="btnToggleWhois">Confirm Toggle</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/whois-privacy/toggle</div>
                </div>

                <div class="card" id="toggleProxy" data-section="toggleProxy">
                    <h3>Toggle Proxy Subscription (PUT)</h3>
                    <div class="form-grid">
                        <div class="form-group floating">
                            <input type="text" id="proxyDomain" value="" placeholder=" ">
                            <label>Domain Name *</label>
                        </div>
                        <div class="form-group floating">
                            <select id="proxyAction" class="floating-select">
                                <option value="subscribe">Subscribe</option>
                                <option value="unsubscribe">Unsubscribe</option>
                            </select>
                            <label>Action *</label>
                        </div>
                    </div>
                    <button class="btn btn-primary" id="btnToggleProxy">Confirm Proxy</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/proxy</div>
                </div>

                <!-- Group 3: Lifecycle -->

                <div class="card" id="renew" data-section="renew">
                    <h3>Renew Domain (POST)</h3>
                    <div class="form-grid">
                        <div class="form-group floating full-width">
                            <input type="text" id="renewDomain" value="" placeholder=" ">
                            <label>Domain Name *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="number" id="renewTerm" value="1" min="1" max="10" placeholder=" ">
                            <label>Term (Years) *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="date" id="renewExpiry" value="" placeholder=" ">
                            <label>Current Expiry</label>
                        </div>
                    </div>
                    <button class="btn btn-primary" id="btnRenew">Renew Now</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/renew</div>
                </div>

                <div class="card" id="restore" data-section="restore">
                    <h3>Restore Domain (POST)</h3>
                    <div class="form-group floating">
                        <input type="text" id="restoreDomain" value="" placeholder=" ">
                        <label>Domain Name *</label>
                    </div>
                    <button class="btn btn-primary" id="btnRestore">Restore Now</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><span>1</span> <b>API</b> /domain/v2/restore</div>
                </div>

                <div class="card" id="delete" data-section="delete">
                    <h3>Delete Domain (DELETE)</h3>
                    <div class="form-group floating">
                        <input type="text" id="delDomain" value="" placeholder=" ">
                        <label>Domain Name *</label>
                    </div>
                    <button class="btn btn-danger" id="btnDelete">Delete Domain</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/delete</div>
                </div>

                <!-- Group 4: Verification & Auth -->
                <div class="card" id="resendVerify" data-section="resendVerify">
                    <h3>Resend Verification (POST)</h3>
                    <div class="form-group floating">
                        <input type="text" id="rvDomain" value="" placeholder=" ">
                        <label>Domain Name *</label>
                    </div>
                    <button class="btn btn-primary" id="btnResendVerify">Resend Email</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/resend-verification-email</div>
                </div>

                <div class="card" id="downloadCert" data-section="downloadCert">
                    <h3>Download Certificate (GET)</h3>
                    <div class="form-grid">
                        <div class="form-group floating">
                            <input type="text" id="dcDomain" value="" placeholder=" ">
                            <label>Domain Name *</label>
                        </div>
                        <div class="form-group floating">
                            <select id="dcLang" class="floating-select">
                                <option value="eng" selected>English (eng)</option>
                                <option value="vie">Vietnamese (vie)</option>
                                <option value="chi">S-Chinese (chi)</option>
                            </select>
                            <label>Language *</label>
                        </div>
                    </div>
                    <button class="btn btn-secondary" id="btnDownloadCert">Download PDF</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/download/certificate</div>
                </div>

                <div class="card" id="resetAuth" data-section="resetAuth">
                    <h3>Reset Auth Info (POST)</h3>
                    <div class="form-group floating">
                        <input type="text" id="resetAuthDomain" value="" placeholder=" ">
                        <label>Domain Name *</label>
                    </div>
                    <button class="btn btn-primary" id="btnResetAuth">Reset Info</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><span>1</span> <b>API</b> /domain/v2/reset-auth</div>
                </div>

                <div class="card" id="sendAuth" data-section="sendAuth">
                    <h3>Send Auth Info (POST)</h3>
                    <div class="form-group floating">
                        <input type="text" id="sendAuthDomain" value="" placeholder=" ">
                        <label>Domain Name *</label>
                    </div>
                    <button class="btn btn-primary" id="btnSendAuth">Send to Email</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><span>1</span> <b>API</b> /domain/v2/send-auth</div>
                </div>

                <div class="card" id="uploadDoc" data-section="uploadDoc">
                    <h3>Upload Verification Doc (POST)</h3>
                    <div class="form-grid">
                        <div class="form-group floating">
                            <input type="text" id="upOrderId" value="" placeholder=" ">
                            <label>Order ID *</label>
                        </div>
                        <div class="form-group floating">
                            <select id="upType" class="floating-select">
                                <option value="nric">NRIC</option>
                                <option value="business_registration">Business Registration</option>
                                <option value="proxy">Proxy</option>
                            </select>
                            <label>Document Type *</label>
                        </div>
                        <div class="form-group full-width">
                            <input type="file" id="upFile" class="custom-file-input">
                        </div>
                    </div>
                    <button class="btn btn-primary" id="btnUploadDoc">Upload Document</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/upload-document/{id}</div>
                </div>

                <div class="card" id="stats" data-section="stats">
    <h3>Domain Statistics (GET)</h3>
    
    <div class="form-group floating">
        <select id="statsType" class="floating-select">
            <option value="">All Statistics</option>
            <option value="totalActive">Total Active</option>
            <option value="totalExpired">Total Expired</option>
            <option value="totalPending">Total Pending</option>
            <option value="totalDeleted">Total Deleted</option>
            <option value="totalTransferProtected">Total Transfer Protected</option>
            <option value="totalNameProtected">Total Name Protected</option>
            <option value="totalRedemptionGrace">Total Redemption Grace</option>
            <option value="totalPendingVerify">Total Pending Delete</option>
            <option value="totalPending">Total Pending Verify</option>
        </select>
        <label>Statistics Type</label>
    </div>
    
    <div class="form-group floating">
        <select id="typeFilter" class="floating-select">
            <option value="">All Types</option>
            <option value="typeA">Type A</option>
            <option value="typeB">Type B</option>
        </select>
        <label>Type Filter</label>
    </div>
    
    <button class="btn btn-secondary" id="btnGetStats">Fetch Stats</button>
    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/statistics</div>
</div>

<div class="card" id="topAvailable" data-section="topAvailable">
    <h3>Top Available List (GET)</h3>
    <div class="form-group floating">
        <input type="text" id="topDomain" value="example.com" placeholder=" ">
        <label>Reference Domain *</label>
    </div>
    <button class="btn btn-secondary" id="btnTopAvail">Search Top List</button>
    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/top-domain-available-list</div>
</div>
        `;
    },
    init: () => {
        // Pattern
        document.getElementById('btnCheckPattern').addEventListener('click', async () => {            
            if (!validateRequiredFields('checkPattern')) return;
            const domain = document.getElementById('patternDomain').value.trim();
            await apiRequest('GET', `/domain/v2/domain/check-pattern?domain=${domain}`);
        });

        // Query
        document.getElementById('btnQueryDomain').addEventListener('click', async () => {
            if (!validateRequiredFields('query')) return;
            const domain = document.getElementById('queryDomain').value.trim();
            const rescode = document.getElementById('queryRescode').value.trim();
            let endpoint = `/domain/v2/query?domainName=${domain}`;
            if (rescode) {
                endpoint += `&rescode=${rescode}`;
            }
            await apiRequest('GET', endpoint);
        });

        // Count
        document.getElementById('btnCountDomains').addEventListener('click', async () => {
            await apiRequest('GET', '/domain/v2/domain/count');
        });

        // Info
        document.getElementById('btnGetInfo').addEventListener('click', async () => {
            if (!validateRequiredFields('info')) return;
            const domain = document.getElementById('infoDomain').value.trim();
            await apiRequest('GET', `/domain/v2/domain/info?domain=${domain}`);
        });

        // WHOIS
        document.getElementById('btnGetWhois').addEventListener('click', async () => {
            const domain = document.getElementById('whoisDomain').value.trim();
            await apiRequest('GET', `/domain/v2/whois?domainName=${domain}`);
        });

        // Update Status
        document.getElementById('btnUpdateStatus').addEventListener('click', async () => {
            const domain = document.getElementById('statusDomain').value.trim();
            const status = document.getElementById('newStatus').value;
            await apiRequest('PUT', `/domain/v2/status?domainName=${domain}&status=${status}`);
        });

        // Default NS
        document.getElementById('btnGetDefaultNs').addEventListener('click', async () => {
            await apiRequest('GET', '/domain/v2/dns/default');
        });

        // Update NS
        document.getElementById('btnUpdateNs').addEventListener('click', async () => {
            const domain = document.getElementById('nsDomain').value.trim();
            const nsList = document.getElementById('nsList').value.split(',').map(s => s.trim()).filter(s => s);
            await apiRequest('PUT', `/domain/v2/dns?domainName=${domain}`, { nameservers: nsList });
        });

        // Toggle Whois
        document.getElementById('btnToggleWhois').addEventListener('click', async () => {
            const domain = document.getElementById('twDomain').value.trim();
            const active = document.getElementById('twActive').value === 'true';
            await apiRequest('PUT', '/domain/v2/whois-privacy/toggle', { domainName: domain, active: active });
        });

        // Toggle Proxy
        document.getElementById('btnToggleProxy').addEventListener('click', async () => {
            const domain = document.getElementById('proxyDomain').value.trim();
            const action = document.getElementById('proxyAction').value;
            await apiRequest('PUT', '/domain/v2/proxy', { domainName: domain, action: action });
        });
    }}
