import { apiRequest, validateRequiredFields } from '../core/api-client.js';

export const DomainHostModule = {
    render: () => {
        return `
            <div class="module-header">
                <h2><i class="fa-solid fa-server"></i> Domain Host Operations</h2>
                <p>Quản lý các Name Servers (Hosts) gắn với tên miền tại WebNIC.</p>
            </div>

            <div class="grid">
                <!-- Check Host -->
                <div class="card full-width" id="check" data-section="check">
                    <h3>Check Host (POST)</h3>
                    <div class="form-grid">
                        <div class="form-group floating">
                            <input type="text" id="hostCheckName" value="ns1.webnic.cc" placeholder=" ">
                            <label>Host Name *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="hostCheckExt" value="com" placeholder=" ">
                            <label>Extension (e.g. com) *</label>
                        </div>
                    </div>
                    <button class="btn btn-secondary" id="btnCheckHost">Check Availability</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/host/check</div>
                </div>

                <!-- Create Host -->
                <div class="card full-width" id="create" data-section="create">
                    <h3>Create Host By Extension (POST)</h3>
                    <div class="form-grid">
                        <div class="form-group floating">
                            <input type="text" id="hostCreateName" value="ns1.example.com" placeholder=" ">
                            <label>Host Name *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="hostCreateIps" value="1.1.1.1, 1.1.1.2" placeholder=" ">
                            <label>IP List (comma separated) *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="hostCreateExt" value="com" placeholder=" ">
                            <label>Single Extension (Optional)</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="hostCreateExtList" value="" placeholder=" ">
                            <label>Extension List (comma separated, Optional)</label>
                        </div>
                    </div>
                    <button class="btn btn-primary" id="btnCreateHost">Create Host</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/host/create/extension</div>
                    <div class="helper-text"><i class="fa-solid fa-circle-info"></i><span>Bắt buộc phải điền Single Extension HOẶC Extension List</span></div>
                </div>

                <!-- Modify Host -->
                <div class="card full-width" id="modify" data-section="modify">
                    <h3>Modify Host (POST)</h3>
                    <div class="form-grid">
                        <div class="form-group floating">
                            <input type="text" id="hostModifyName" value="ns1.example.com" placeholder=" ">
                            <label>Host Name *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="hostModifyIps" value="1.1.1.3, 1.1.1.4" placeholder=" ">
                            <label>New IP List (comma separated) *</label>
                        </div>
                    </div>
                    <button class="btn btn-primary" id="btnModifyHost">Modify Host</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/host/modify</div>
                </div>

                <!-- Get Host Info -->
                <div class="card full-width" id="info" data-section="info">
                    <h3>Get Host Info (GET)</h3>
                    <div class="form-group floating">
                        <input type="text" id="hostInfoName" value="ns1.example.com" placeholder=" ">
                        <label>Host Name *</label>
                    </div>
                    <button class="btn btn-secondary" id="btnGetHostInfo">Fetch Info</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/host/info</div>
                </div>

                <!-- Delete Host By Extension -->
                <div class="card full-width" id="delete" data-section="delete">
                    <h3>Delete Host By Extension (DELETE)</h3>
                    <div class="form-grid">
                        <div class="form-group floating">
                            <input type="text" id="hostDeleteName" value="ns1.example.com" placeholder=" ">
                            <label>Host Name *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="text" id="hostDeleteExt" value="com" placeholder=" ">
                            <label>Target Extension *</label>
                        </div>
                    </div>
                    <button class="btn btn-danger" id="btnDeleteHost">Delete Host</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/host/extension</div>
                </div>

                <!-- Get Host List -->
                <div class="card full-width" id="list" data-section="list">
                    <h3>Get Host List (POST)</h3>
                    <div class="form-grid">
                        <div class="form-group floating">
                            <input type="text" id="hostListHostname" value="" placeholder=" ">
                            <label>Filter by Hostname (Optional)</label>
                        </div>
                        <div class="form-group floating">
                            <select id="hostListStatus" class="floating-select">
                                <option value="" selected>All</option>
                                <option value="active">Active</option>
                            </select>
                            <label>Filter by Status</label>
                        </div>
                        <div class="form-group floating">
                            <input type="number" id="hostListPage" value="1" min="1" placeholder=" ">
                            <label>Page Number *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="number" id="hostListPageSize" value="10" min="1" max="100" placeholder=" ">
                            <label>Page Size *</label>
                        </div>
                    </div>
                    <button class="btn btn-secondary" id="btnGetHostList">Search Host List</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/host/list</div>
                </div>

                <!-- Get Host Registered Registries -->
                <div class="card full-width" id="registries" data-section="registries">
                    <h3>Get Host Registered Registries (GET)</h3>
                    <div class="form-group floating">
                        <input type="text" id="hostRegName" value="ns1.webnic.cc" placeholder=" ">
                        <label>Host Name *</label>
                    </div>
                    <button class="btn btn-secondary" id="btnGetHostRegistries">Get Registries</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/host/registered-registries</div>
                </div>

                <!-- Get Host linked Domain List -->
                <div class="card full-width" id="linkedDomains" data-section="linkedDomains">
                    <h3>Get Host linked Domain List (POST)</h3>
                    <div class="form-grid">
                        <div class="form-group floating">
                            <input type="text" id="hostLinkName" value="ns1.nameserver.cc" placeholder=" ">
                            <label>Nameserver (Optional)</label>
                        </div>
                        <div class="form-group floating">
                            <input type="number" id="hostLinkPage" value="1" min="1" placeholder=" ">
                            <label>Page Number *</label>
                        </div>
                        <div class="form-group floating">
                            <input type="number" id="hostLinkPageSize" value="10" min="1" max="100" placeholder=" ">
                            <label>Page Size *</label>
                        </div>
                    </div>
                    <button class="btn btn-secondary" id="btnGetLinkedDomains">Search Linked Domains</button>
                    <div class="helper-text"><i class="fa-solid fa-link"></i><b>API</b> /domain/v2/host/domainlist/search</div>
                    <div class="helper-text"><i class="fa-solid fa-circle-info"></i><span>Danh sách có thể rất lớn, hãy dùng phân trang hợp lý.</span></div>
                </div>

            </div>
        `;
    },
    init: () => {
        // Check Host
        document.getElementById('btnCheckHost').addEventListener('click', async () => {
            if (!validateRequiredFields('check')) return;
            const nameserver = document.getElementById('hostCheckName').value.trim();
            const ext = document.getElementById('hostCheckExt').value.trim();
            await apiRequest('POST', `/domain/v2/host/check?nameserver=${nameserver}&ext=${ext}`);
        });

        // Create Host
        document.getElementById('btnCreateHost').addEventListener('click', async () => {
            if (!validateRequiredFields('create')) return;

            const host = document.getElementById('hostCreateName').value.trim();
            const ips = document.getElementById('hostCreateIps').value.split(',').map(i => i.trim()).filter(i => i);
            const ext = document.getElementById('hostCreateExt').value.trim();
            const extListStr = document.getElementById('hostCreateExtList').value;
            const extList = extListStr ? extListStr.split(',').map(e => e.trim()).filter(e => e) : undefined;

            if (!ext && (!extList || extList.length === 0)) {
                alert("Vui lòng nhập Extension hoặc Extension List!");
                return;
            }

            const payload = { host: host, ipList: ips };
            if (extList && extList.length > 0) {
                payload.extList = extList;
            } else if (ext) {
                payload.ext = ext;
            }

            await apiRequest('POST', '/domain/v2/host/create/extension', payload);
        });

        // Modify Host
        document.getElementById('btnModifyHost').addEventListener('click', async () => {
            if (!validateRequiredFields('modify')) return;

            const host = document.getElementById('hostModifyName').value.trim();
            const ips = document.getElementById('hostModifyIps').value.split(',').map(i => i.trim()).filter(i => i);

            await apiRequest('POST', '/domain/v2/host/modify', { host: host, ipList: ips });
        });

        // Get Host Info
        document.getElementById('btnGetHostInfo').addEventListener('click', async () => {
            if (!validateRequiredFields('info')) return;

            const host = document.getElementById('hostInfoName').value.trim();
            await apiRequest('GET', `/domain/v2/host/info?host=${host}`);
        });

        // Delete Host
        document.getElementById('btnDeleteHost').addEventListener('click', async () => {
            if (!validateRequiredFields('delete')) return;

            const host = document.getElementById('hostDeleteName').value.trim();
            const ext = document.getElementById('hostDeleteExt').value.trim();

            if(confirm(`Are you sure you want to delete host ${host} for extension ${ext}?`)) {
                await apiRequest('DELETE', `/domain/v2/host/extension?host=${host}&ext=${ext}`);
            }
        });

        // Get Host List
        document.getElementById('btnGetHostList').addEventListener('click', async () => {
            if (!validateRequiredFields('list')) return;

            const hostname = document.getElementById('hostListHostname').value.trim();
            const status = document.getElementById('hostListStatus').value;

            const filters = [];
            if (hostname) filters.push({ field: 'hostname', operator: 'LIKE', value: hostname });
            if (status) filters.push({ field: 'status', operator: 'EQUAL', value: status });

            const payload = {
                pagination: {
                    page: parseInt(document.getElementById('hostListPage').value) || 1,
                    pageSize: parseInt(document.getElementById('hostListPageSize').value) || 10
                }
            };
            if (filters.length > 0) payload.filters = filters;

            await apiRequest('POST', '/domain/v2/host/list', payload);
        });

        // Get Host Registered Registries
        document.getElementById('btnGetHostRegistries').addEventListener('click', async () => {
            if (!validateRequiredFields('registries')) return;
            const nameserver = document.getElementById('hostRegName').value.trim();
            await apiRequest('GET', `/domain/v2/host/registered-registries?nameserver=${nameserver}`);
        });

        // Get Host Linked Domain List
        document.getElementById('btnGetLinkedDomains').addEventListener('click', async () => {
            if (!validateRequiredFields('linkedDomains')) return;

            const nameserver = document.getElementById('hostLinkName').value.trim();
            const endpoint = nameserver ? `/domain/v2/host/domainlist/search?nameserver=${nameserver}` : '/domain/v2/host/domainlist/search';

            const payload = {
                pagination: {
                    page: parseInt(document.getElementById('hostLinkPage').value) || 1,
                    pageSize: parseInt(document.getElementById('hostLinkPageSize').value) || 10
                }
            };

            await apiRequest('POST', endpoint, payload);
        });
    }
};
