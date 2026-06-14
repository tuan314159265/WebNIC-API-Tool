import { apiRequest, validateRequiredFields } from '../core/api-client.js';

export const DomainProductModule = {
    render: () => {
        return `
            <div class="module-header">
                <h2><i class="fa-solid fa-boxes-stacked"></i> Domain Product & Pricing</h2>
                <p>Tra cứu bảng giá, khuyến mãi và các quy tắc đặc thù của từng TLD.</p>
            </div>
            <div class="grid">
                <!-- Get Extension Price -->
                <div class="card full-width" id="price" data-section="price">
                    <h3>Get Extension Price (POST)</h3>
                    <div class="form-grid">
                        <div class="form-group floating">
                            <input type="text" id="priceTLDs" value="com,net,org" placeholder=" ">
                            <label>TLD List (comma separated) *</label>
                        </div>
                        <div class="form-group floating">
                            <select id="priceTransType" class="floating-select">
                                <option value="register" selected>Register</option>
                                <option value="renewal">Renewal</option>
                                <option value="transfer">Transfer</option>
                                <option value="restore">Restore</option>
                                <option value="proxy">Proxy</option>
                            </select>
                            <label>Transaction Type *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="number" id="pricePage" value="1" min="1" placeholder=" ">
                            <label>Page Number *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="number" id="pricePageSize" value="10" min="1" max="100" placeholder=" ">
                            <label>Page Size (max 100) *</label>
                        </div>
                    </div>
                    <button class="btn btn-primary" id="btnGetPrice">View Pricing</button>
                    <div class="helper-text mt-10"><b>API:</b> /domain/v2/exts/pricing</div>
                </div>

                <!-- Promo Pricing -->
                <div class="card full-width" id="promo" data-section="promo">
                    <h3>Get Extensions Promo Pricing (POST)</h3>
                    <div class="form-grid">
                        <div class="form-group floating">
                            <input type="text" id="promoTLD" value="cloud" placeholder=" ">
                            <label>Specific TLD *</label>
                        </div>
                        <div class="form-group floating">
                            <select id="promoTransType" class="floating-select">
                                <option value="register" selected>Register</option>
                                <option value="renewal">Renewal</option>
                                <option value="transfer">Transfer</option>
                                <option value="restore">Restore</option>
                                <option value="proxy">Proxy</option>
                                <option value="whois">WHOIS</option>
                                <option value="rereg">Re-register</option>
                            </select>
                            <label>Transaction Type *</label>
                        </div>
                    </div>
                    <button class="btn btn-primary" id="btnGetPromo">View Campaign</button>
                    <div class="helper-text mt-10"><b>API:</b> /domain/v2/exts/promo/pricing</div>
                </div>

                <!-- Smart Query -->
                <div class="card full-width" id="smart" data-section="smart">
                    <h3>Smart Query by TLDs (GET)</h3>
                    <div class="form-grid">
                        <div class="form-group floating">
                            <input type="text" id="smartDomain" value="007.com" placeholder=" ">
                            <label>Domain Name *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="smartSortBy" value="com,my,vn" placeholder=" ">
                            <label>Priority TLDs (com,my,vn...)</label>
                        </div>
                    </div>
                    <button class="btn btn-secondary" id="btnSmartQuery">Search Availability</button>
                    <div class="helper-text mt-10">Cung cấp kiểm tra sẵn có và gợi ý TLDs (max 10). <b>API:</b> /domain/v2/smart-query</div>
                </div>

                <!-- Domain Extensions -->
                <div class="card" id="exts" data-section="exts">
                    <h3>Get Domain Extensions (GET)</h3>
                    <p>Lấy danh sách tất cả các đuôi tên miền mà WebNIC đang cung cấp.</p>
                    <button class="btn btn-secondary" id="btnGetExts">Fetch All Extensions</button>
                    <div class="helper-text mt-10"><b>API:</b> /domain/v2/exts</div>
                </div>

                <!-- Rules RG -->
                <div class="card" id="ruleRg" data-section="ruleRg">
                    <h3>Get Extensions Rule (RG) (GET)</h3>
                    <div class="form-group floating">
                        <input type="text" id="ruleTldRg" value="vn" placeholder=" ">
                        <label>Target TLD *</label>
                    </div>
                    <button class="btn btn-secondary" id="btnGetRuleRg">View General Rules</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/ext-rules</div>
                </div>

                <!-- Rules TF -->
                <div class="card" id="ruleTf" data-section="ruleTf">
                    <h3>Get Extensions Rule (TF) (GET)</h3>
                    <div class="form-group floating">
                        <input type="text" id="ruleTldTf" value="vn" placeholder=" ">
                        <label>Target TLD *</label>
                    </div>
                    <button class="btn btn-secondary" id="btnGetRuleTf">View Transfer Rules</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/ext-rules</div>
                </div>

                <!-- Rules GRACE -->
                <div class="card" id="ruleGrace" data-section="ruleGrace">
                    <h3>Get Extensions Rule (GRACE) (GET)</h3>
                    <div class="form-group floating">
                        <input type="text" id="ruleTldGrace" value="vn" placeholder=" ">
                        <label>Target TLD *</label>
                    </div>
                    <button class="btn btn-secondary" id="btnGetRuleGrace">View Grace Period</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/ext-rules</div>
                </div>

                <!-- Rules DOC -->
                <div class="card full-width" id="ruleDoc" data-section="ruleDoc">
                    <h3>Get Extensions Rule (DOC) (GET)</h3>
                    <div class="form-grid">
                        <div class="form-group floating">
                            <input type="text" id="ruleTldDoc" value="vn" placeholder=" ">
                            <label>Target TLD *</label>
                        </div>
                        <div class="form-group floating">
                            <select id="ruleDocCat" class="floating-select">
                                <option value="individual" selected>Individual</option>
                                <option value="organization">Organization</option>
                            </select>
                            <label>Category *</label>
                        </div>
                    </div>
                    <button class="btn btn-secondary" id="btnGetRuleDoc">View Document Req</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/ext-rules</div>
                </div>

                <!-- Suspend -->
                <div class="card" id="suspend" data-section="suspend">
                    <h3>Suspend Domain (POST)</h3>
                    <div class="form-group floating">
                        <input type="text" id="suspendDomainName" value="" placeholder=" ">
                        <label>Domain Name *</label>
                    </div>
                    <button class="btn btn-danger" id="btnSuspendDomain">Suspend Now</button>
                    <div class="helper-text mt-10">Trạng thái sẽ hiển thị là clientHold trong WHOIS. <b>API:</b> /domain/v2/suspend</div>
                </div>

                <!-- Suspend Status -->
                <div class="card" id="suspendStatus" data-section="suspendStatus">
                    <h3>Get Domain Suspend Status (GET)</h3>
                    <div class="form-group floating">
                        <input type="text" id="statusDomainName" value="" placeholder=" ">
                        <label>Domain Name *</label>
                    </div>
                    <button class="btn btn-secondary" id="btnGetSuspendStatus">Check Status</button>
                    <div class="helper-text mt-10"><b>API:</b> /domain/v2/suspend/status</div>
                </div>
            </div>
        `;
    },
    init: () => {
        // Pricing
        document.getElementById('btnGetPrice').addEventListener('click', async () => {
            if (!validateRequiredFields('price')) return;
            const payload = {
                filters: [
                    { field: 'productKey', value: document.getElementById('priceTLDs').value },
                    { field: 'transtype', value: document.getElementById('priceTransType').value }
                ],
                pagination: {
                    page: parseInt(document.getElementById('pricePage').value) || 1,
                    pageSize: parseInt(document.getElementById('pricePageSize').value) || 10
                }
            };
            await apiRequest('POST', '/domain/v2/exts/pricing', payload);
        });

        // Promo
        document.getElementById('btnGetPromo').addEventListener('click', async () => {
            const payload = {
                ext: document.getElementById('promoTLD').value,
                transtype: document.getElementById('promoTransType').value
            };
            await apiRequest('POST', '/domain/v2/exts/promo/pricing', payload);
        });

        // Smart Query
        document.getElementById('btnSmartQuery').addEventListener('click', async () => {
            const domain = document.getElementById('smartDomain').value.trim();
            const sortBy = document.getElementById('smartSortBy').value.trim();
            await apiRequest('GET', `/domain/v2/smart-query?domainName=${domain}&sortBy=${sortBy}`);
        });

        // Get All Extensions
        document.getElementById('btnGetExts').addEventListener('click', async () => {
            await apiRequest('GET', '/domain/v2/exts');
        });

        // Rule RG
        document.getElementById('btnGetRuleRg').addEventListener('click', async () => {
            const tld = document.getElementById('ruleTldRg').value;
            await apiRequest('GET', `/domain/v2/exts/rule/rg?ext=${tld}`);
        });

        // Rule TF
        document.getElementById('btnGetRuleTf').addEventListener('click', async () => {
            const tld = document.getElementById('ruleTldTf').value;
            await apiRequest('GET', `/domain/v2/exts/rule/tf?ext=${tld}`);
        });

        // Rule GRACE
        document.getElementById('btnGetRuleGrace').addEventListener('click', async () => {
            const tld = document.getElementById('ruleTldGrace').value;
            await apiRequest('GET', `/domain/v2/exts/rule/grace?ext=${tld}`);
        });

        // Rule DOC
        document.getElementById('btnGetRuleDoc').addEventListener('click', async () => {
            const tld = document.getElementById('ruleTldDoc').value;
            await apiRequest('GET', `/domain/v2/exts/rule/doc?ext=${tld}`);
        });

        // Suspend
        document.getElementById('btnSuspendDomain').addEventListener('click', async () => {
            const domain = document.getElementById('suspendDomainName').value.trim();
            if(!domain) return alert('Enter domain name');
            await apiRequest('POST', `/domain/v2/suspend?domainName=${domain}`);
        });

        // Suspend Status
        document.getElementById('btnGetSuspendStatus').addEventListener('click', async () => {
            const domain = document.getElementById('statusDomainName').value.trim();
            if(!domain) return alert('Enter domain name');
            await apiRequest('GET', `/domain/v2/suspend/status?domainName=${domain}`);
        });
    }
};
