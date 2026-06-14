const BASE_URL = 'https://oteapi.webnic.cc';

/**
 * Hiển thị Toast Notification (Thông báo góc màn hình)
 */
function showToast(type, title, message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`; // type: 'error' or 'success'

    const iconClass = type === 'error' ? 'fa-circle-xmark' : 'fa-circle-check';

    toast.innerHTML = `
        <div class="toast-icon"><i class="fa-solid ${iconClass}"></i></div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close"><i class="fa-solid fa-xmark"></i></button>
    `;

    container.appendChild(toast);

    // Kích hoạt animation trượt vào
    setTimeout(() => toast.classList.add('show'), 10);

    // Xử lý nút đóng
    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.onclick = () => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    };

    // Tự động đóng sau 5 giây
    setTimeout(() => {
        if(toast.parentElement) {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }
    }, 5000);
}

/**
 * Validate các trường bắt buộc (những label chứa dấu *)
 * @param {string} containerId - ID của container chứa các input (vd: 'register', 'query')
 * @returns {boolean} - true nếu hợp lệ, false nếu thiếu dữ liệu
 */
function validateRequiredFields(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return true; // Nếu không truyền id, bỏ qua validate

    let isValid = true;

    // Tìm tất cả các form-group nổi bên trong container
    const formGroups = container.querySelectorAll('.form-group.floating');

    formGroups.forEach(group => {
        const label = group.querySelector('label');
        const input = group.querySelector('input, select');

        if (label && label.innerText.includes('*') && input) {
            // Xóa viền đỏ cũ trước khi kiểm tra lại
            input.classList.remove('input-error');

            if (input.value.trim() === '') {
                // Thêm viền đỏ và báo lỗi
                input.classList.add('input-error');
                isValid = false;

                // Lắng nghe sự kiện gõ phím để tắt viền đỏ ngay khi user sửa lỗi
                input.addEventListener('input', function removeError() {
                    input.classList.remove('input-error');
                    input.removeEventListener('input', removeError);
                });
            }
        }
    });

    if (!isValid) {
        showToast('error', 'Validation Error', 'Vui lòng điền đầy đủ các trường bắt buộc có dấu (*).');
    }

    return isValid;
}

/**
 * Sinh đoạn mã mẫu (Snippet) dựa trên tham số request
 * Hỗ trợ cả chuẩn JSON (mặc định) và Multipart FormData (Upload file)
 */
function generateCodeSnippet(method, endpoint, rawData, isMultipart = false) {
    const token = document.getElementById('token').value.trim() || '<YOUR_TOKEN>';

    let code = `const myHeaders = new Headers();\n`;
    code += `myHeaders.append("Authorization", "Bearer ${token}");\n`;

    // Header linh hoạt theo loại dữ liệu
    if (!isMultipart) {
        code += `myHeaders.append("Content-Type", "application/json");\n`;
    }
    code += `myHeaders.append("Accept", "application/json");\n\n`;

    // Tạo Body linh hoạt
    if (rawData) {
        if (isMultipart) {
            code += `const formdata = new FormData();\n`;
            code += `formdata.append("type", "business_registration"); // Ví dụ\n`;
            code += `formdata.append("file", fileInput.files[0], "document.pdf");\n\n`;
        } else {
            // Lọc dữ liệu rỗng trước khi in ra snippet cho sạch
            const cleanData = cleanObject(rawData);
            code += `const raw = JSON.stringify(${JSON.stringify(cleanData, null, 3)});\n\n`;
        }
    }

    code += `const requestOptions = {\n`;
    code += `   method: "${method}",\n`;
    code += `   headers: myHeaders,\n`;

    if (rawData) {
        code += isMultipart ? `   body: formdata,\n` : `   body: raw,\n`;
    }
    code += `   redirect: "follow"\n`;
    code += `};\n\n`;

    code += `fetch("${BASE_URL}${endpoint}", requestOptions)\n`;
    code += `   .then((response) => {\n`;
    code += `       const contentType = response.headers.get("content-type");\n`;
    code += `       if (contentType && contentType.includes("application/json")) {\n`;
    code += `           return response.json();\n`;
    code += `       }\n`;
    code += `       return response.blob();\n`;
    code += `   })\n`;
    code += `   .then((result) => console.log(result))\n`;
    code += `   .catch((error) => console.error(error));`;

    return code;
}

/**
 * Hiển thị Popup Review Code
 */
function showCodePopup(method, endpoint, data, isMultipart) {
    return new Promise((resolve) => {
        const modal = document.getElementById('codeModal');
        const codeElem = document.getElementById('codeSnippet');
        const confirmBtn = document.getElementById('confirmSend');
        const cancelBtn = document.getElementById('cancelSend');
        const closeBtn = document.getElementById('closeModal');

        codeElem.innerText = generateCodeSnippet(method, endpoint, data, isMultipart);
        modal.classList.remove('hidden');

        const cleanup = (result) => {
            modal.classList.add('hidden');
            confirmBtn.onclick = null;
            cancelBtn.onclick = null;
            closeBtn.onclick = null;
            resolve(result);
        };

        confirmBtn.onclick = () => cleanup(true);
        cancelBtn.onclick = () => cleanup(false);
        closeBtn.onclick = () => cleanup(false);
    });
}

/**
 * Hàm loại bỏ các key có giá trị null, undefined hoặc chuỗi rỗng
 */
function cleanObject(obj) {
    if (obj === null || typeof obj !== 'object') return obj;

    const cleaned = Array.isArray(obj) ? [] : {};

    for (const key in obj) {
        let value = obj[key];

        // Đệ quy nếu giá trị là object
        if (value !== null && typeof value === 'object') {
            value = cleanObject(value);
        }

        // Chỉ giữ lại nếu có giá trị (không null, không rỗng, không undefined)
        // Lưu ý: cho phép số 0 và boolean false
        if (value !== null && value !== undefined && value !== '' &&
            !(typeof value === 'object' && Object.keys(value).length === 0)) {
            if (Array.isArray(cleaned)) {
                cleaned.push(value);
            } else {
                cleaned[key] = value;
            }
        }
    }
    return cleaned;
}

/**
 * Hàm core để thực hiện fetch request
 */
async function apiRequest(method, endpoint, rawData = null, isMultipart = false) {
    const token = document.getElementById('token').value.trim();

    // Lọc sạch dữ liệu rỗng trước khi hiện Popup và gửi đi
    // Multipart data (FormData) không cần clean kiểu này
    const data = (rawData && !isMultipart) ? cleanObject(rawData) : rawData;

    // Hiển thị Popup Review trước khi gửi
    // Với FormData, chúng ta truyền cờ isMultipart xuống để popup sinh code chính xác
    const displayData = isMultipart ? { message: "[Binary/Multipart Data]" } : data;
    const isConfirmed = await showCodePopup(method, endpoint, rawData, isMultipart);

    if (!isConfirmed) {
        showResponse("Request cancelled by user.");
        return;
    }

    const headers = {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json'
    };

    // Nếu không phải multipart, mặc định là JSON
    if (!isMultipart) {
        headers['Content-Type'] = 'application/json';
    }

    const options = {
        method: method,
        headers: headers
    };

    if (data) {
        options.body = isMultipart ? data : JSON.stringify(data);
    }

    try {
        showResponse("Sending Request...");
        const response = await fetch(`${BASE_URL}${endpoint}`, options);

        // Kiểm tra content-type để parse đúng cách
        const contentType = response.headers.get("content-type");
        if (contentType && contentType.indexOf("application/json") !== -1) {
            const result = await response.json();
            showResponse(result);

            // Xử lý báo lỗi API dựa trên trường code của WebNIC
            if (result.code !== "1000") {
                const subCode = result.error?.subCode || result.code;
                const errMsg = result.error?.message || result.message || "Unknown API Error";
                showToast('error', `API Error: ${subCode}`, errMsg);
            } else {
                showToast('success', 'Success', result.message || "Request completed successfully.");
            }

            return result;
        } else {
            // Nếu là PDF hoặc file khác
            const blob = await response.blob();
            showResponse("File received (Binary Blob). Check browser downloads or network tab.");
            showToast('success', 'Success', 'File downloaded successfully.');
            return blob;
        }
    } catch (error) {
        showResponse({ error: "Network Error", message: error.message });
        showToast('error', 'Network Error', error.message);
        throw error;
    }
}

/**
 * Hiển thị kết quả JSON lên màn hình
 */
function showResponse(data) {
    const output = document.getElementById('responseOutput');
    if (typeof data === 'string') {
        output.innerText = data;
    } else {
        output.innerText = JSON.stringify(data, null, 4);
    }
}

export { apiRequest, showResponse, validateRequiredFields, showToast };
