// Contact
import { ContactModule } from './modules/contact.js';
import { DomainModule } from './modules/domain.js';
import { DomainRegisterModule } from './modules/domainRegister.js';
import { QueryContactModule } from './modules/queryContact.js';
import { ModifyContactModule } from './modules/modifyContact.js';
import { DeleteContactModule } from './modules/deleteContact.js';
import { CreateContactAtRegistryModule } from './modules/createContactAtRegistry.js';
import { ModifyAtSystemModule } from './modules/modifyAtSystem.js';
import { ModifyAtRegistryModule } from './modules/modifyAtRegistry.js';
// Domain Host
import { DomainHostModule } from './modules/domainHost.js';
import { DomainDnssecModule } from './modules/domainDnssec.js';
import { DomainTransferModule } from './modules/domainTransfer.js';
import { DomainMiscModule } from './modules/domainMisc.js';
// Registrant
import { RegistrantModule } from './modules/registrant.js';
// Domain Product
import { DomainProductModule } from './modules/domainProduct.js';

const modules = {
    'contact': ContactModule,
    'domain': DomainModule,
    'domainRegister': DomainRegisterModule,
    'queryContact': QueryContactModule,
    'modifyContact': ModifyContactModule,
    'deleteContact': DeleteContactModule,
    'createContactAtRegistry': CreateContactAtRegistryModule,
    'modifyAtSystem': ModifyAtSystemModule,
    'modifyAtRegistry': ModifyAtRegistryModule,
    'domainHost': DomainHostModule,
    'domainDnssec': DomainDnssecModule,
    'domainTransfer': DomainTransferModule,
    'domainMisc': DomainMiscModule,
    'registrant': RegistrantModule,
    'domainProduct': DomainProductModule
};

function switchModule(moduleId, subId = null) {
    console.log("Switching to module:", moduleId, subId ? `(Sub: ${subId})` : "");
    const module = modules[moduleId];
    if (module) {
        const contentArea = document.getElementById('main-content');
        if (contentArea) {
            contentArea.innerHTML = module.render();
            if (typeof module.init === 'function') {
                module.init();     
            }

            // Nếu có subId, scroll đến element tương ứng
            if (subId) {
                setTimeout(() => {
                    const target = document.querySelector(`[data-section="${subId}"]`) || document.getElementById(subId);
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        target.classList.add('highlight-flash');
                        setTimeout(() => target.classList.remove('highlight-flash'), 2000);
                    }
                }, 100); // Đợi DOM render xong rồi mới cuộn
            }
        }

        // Cập nhật trạng thái active cho submenu item
        document.querySelectorAll('.submenu li').forEach(li => {
            li.classList.remove('active');
        });

        // Tìm active item chính xác hơn với cả data-sub nếu có
        let activeSelector = `.submenu li[data-module="${moduleId}"]`;
        if (subId) activeSelector += `[data-sub="${subId}"]`;

        const activeItem = document.querySelector(activeSelector);
        if (activeItem) {
            activeItem.classList.add('active');
            const group = activeItem.closest('.menu-group');
            if (group) group.classList.add('open');
        }
    } else {
        console.error("Module not found:", moduleId);
    }
}

// Khởi tạo ứng dụng
document.addEventListener('DOMContentLoaded', () => {
    console.log("App initialized - Arch Linux WebNIC Portal");

    // Xử lý toggle menu cha (Group)
    document.querySelectorAll('.group-header').forEach(header => {
        header.addEventListener('click', () => {
            const group = header.closest('.menu-group');
            if (group) {
                group.classList.toggle('open');
            }
        });
    });

    // Lắng nghe sự kiện click trên các submenu item
    document.querySelectorAll('.submenu li').forEach(li => {
        li.addEventListener('click', (e) => {
            e.stopPropagation(); // Ngăn sự kiện nổi lên header
            const moduleId = li.getAttribute('data-module');
            const subId = li.getAttribute('data-sub');
            if (moduleId && !li.classList.contains('disabled')) {
                switchModule(moduleId, subId);
            }
        });
    });

    // Modal logic
    const modal = document.getElementById('codeModal');
    const closeBtn = document.getElementById('closeModal');
    const cancelBtn = document.getElementById('cancelSend');
    const copyBtn = document.getElementById('copyCode');

    if (modal) {
        if (closeBtn) closeBtn.onclick = () => modal.classList.add('hidden');
        if (cancelBtn) cancelBtn.onclick = () => modal.classList.add('hidden');

        if (copyBtn) {
            copyBtn.onclick = () => {
                const codeElem = document.getElementById('codeSnippet');
                if (codeElem) {
                    const code = codeElem.innerText;
                    navigator.clipboard.writeText(code).then(() => {
                        const icon = copyBtn.querySelector('i');
                        if (icon) {
                            icon.classList.replace('fa-copy', 'fa-check');
                            setTimeout(() => icon.classList.replace('fa-check', 'fa-copy'), 2000);
                        }
                    });
                }
            };
        }

        window.onclick = (event) => {
            if (event.target == modal) {
                modal.classList.add('hidden');
            }
        };
    }

    // Mặc định load module contact
    switchModule('contact');
});
