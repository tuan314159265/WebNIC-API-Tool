# Báo Cáo Tích Hợp WebNIC API

Dự án này đã thực hiện ánh xạ giao diện và logic gọi API cho **toàn bộ các chức năng** được yêu cầu.
Dưới đây là danh sách các Request (Fetch API) thực tế được sinh ra từ các form trên hệ thống:

### 1. Create Contact (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "registrant": {
      "category": "individual",
      "firstName": "Tuan",
      "lastName": "Tran",
      "email": "tuan@example.com"
   }
});

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/contact/create", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 2. Query Contact Info (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/contact/info?contactId=WNC123", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 3. Modify Contact (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "contactId": "WNC123",
   "details": {
      "firstName": "Tuan New"
   }
});

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/contact/modify", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 4. Delete Contact (DELETE)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "DELETE",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/contact/delete?contactId=WNC123", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 5. Create Contact at Registry (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "contactId": "WNC123",
   "ext": "vn"
});

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/contact/create/registry", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 6. Modify Contact at Local System only (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "contactId": "WNC123"
});

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/contact/modify/system", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 7. Modify Contact at Registry (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "contactId": "WNC123",
   "ext": "vn"
});

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/contact/modify/registry", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 8. Create Registrant Account (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/registrant/create?username=user_test_2026", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 9. Get Registrant Account List (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/registrant/list?username=webni", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 10. Send Login Info (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/registrant/send-login?registrantUserId=REG1001", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 11. Update Registrant User by Domain List (PUT)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "username": "user_test_2026",
   "domainList": [
      "domain1.com"
   ]
});

const requestOptions = {
   method: "PUT",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/domain-list/registrant", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 12. Modify Registrant Account (PUT)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "PUT",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/registrant-account?domainName=domain1.com&registrantUsername=user_test_2026", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 13. Get Extension Price (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "filters": [
      {
         "field": "productKey",
         "value": "com"
      }
   ],
   "pagination": {
      "page": 1,
      "pageSize": 10
   }
});

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/exts/pricing", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 14. Get Extensions Promo Pricing (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "ext": "cloud",
   "transtype": "register"
});

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/exts/promo/pricing", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 15. Smart Query by TLDs (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/smart-query?domainName=007.com&sortBy=com,my,vn", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 16. Get Domain Extensions (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/exts", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 17. Get Extensions Rule (RG) (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/ext-rules?ext=vn&ruleType=registration", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 18. Get Extensions Rule (TF) (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/ext-rules?ext=vn&ruleType=rertransfer", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 19. Get Extensions Rule (GRACE) (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/ext-rules?ext=vn&ruleType=grace", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 20. Get Extensions Rule (DOC) (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/ext-rules?ext=vn&ruleType=DOCUPLOAD&category=organization", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 21. Suspend Domain (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/suspend?domainName=example.com", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 22. Get Domain Suspend Status (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/suspend/status?domainName=example.com", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 23. Check Domain Pattern (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/domain/check-pattern?domain=example.com", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 24. Query Domain (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/query?domainName=example.com", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 25. Count Total Domains (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/domain/count", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 26. Get Domain Info (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/domain/info?domain=example.com", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 27. Get Universal WHOIS Information (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/whois?domainName=example.com", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 28. Update Domain Status (PUT)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "PUT",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/status?domainName=example.com&status=active", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 29. Get WebNIC Default Nameservers (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/dns/default", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 30. Update Domain Nameserver (PUT)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "nameservers": [
      "ns1.web.cc",
      "ns2.web.cc"
   ]
});

const requestOptions = {
   method: "PUT",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/dns?domainName=example.com", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 31. Toggle Whois Privacy (PUT)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "domainName": "example.com",
   "active": true
});

const requestOptions = {
   method: "PUT",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/whois-privacy/toggle", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 32. Toggle Proxy Subscription (PUT)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "domainName": "example.com",
   "action": "subscribe"
});

const requestOptions = {
   method: "PUT",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/proxy", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 33. Register Domain (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "domainName": "test-2026.com",
   "term": 1,
   "domainType": "standard",
   "lang": "eng",
   "nameservers": [
      "ns1.web.cc",
      "ns2.web.cc"
   ],
   "registrantContactId": "WNC969630T",
   "administratorContactId": "WNC969630T",
   "technicalContactId": "WNC969630T",
   "billingContactId": "WNC969630T",
   "registrantUserId": "REG100015",
   "addons": {
      "proxy": true
   }
});

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/register", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 34. Renew Domain (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "domainName": "example.com",
   "term": 1
});

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/renew", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 35. Restore Domain (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "domainName": "example.com",
   "agreeRestorePolicy": true
});

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/restore", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 36. Delete Domain (DELETE)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "DELETE",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/delete?domainName=example.com", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 37. Resend Domain Verification Email (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/resend-verification-email?domainName=example.com", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 38. Download Certificate (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/download/certificate?domainName=example.com&lang=eng", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 39. Reset Authorization Information (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/auth-info/reset?domainName=example.com", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 40. Send Authorization Information (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/auth-info/send?domainName=example.com", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 41. Upload Verification Document (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/upload-document/ORD123", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 42. Get Domain Statistics (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/statistics", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 43. Get Top Domain Available List (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/top-domain-available-list?domainName=example.com", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 44. Check Host (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/host/check?nameserver=ns1.webnic.cc&ext=com", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 45. Get Host Info (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/host/info?host=ns1.example.com", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 46. Modify Host (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "host": "ns1.example.com",
   "ipList": [
      "1.1.1.3",
      "1.1.1.4"
   ]
});

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/host/modify", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 47. Get Host List (Pagination) (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "pagination": {
      "page": 1,
      "pageSize": 10
   }
});

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/host/list", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 48. Create Host By Extension (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "host": "ns1.example.com",
   "ipList": [
      "1.1.1.1"
   ],
   "ext": "com"
});

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/host/create/extension", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 49. Delete Host By Extension (DELETE)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "DELETE",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/host/extension?host=ns1.example.com&ext=com", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 50. Get Host Registered Registries (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/host/registered-registries?nameserver=ns1.webnic.cc", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 51. Get Host linked Domain List (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "pagination": {
      "page": 1,
      "pageSize": 10
   }
});

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/host/domainlist/search?nameserver=ns1.nameserver.cc", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 52. Check DNSSEC Supported (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/dnssec/support?domainName=example.com", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 53. Get DNSSEC Info (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/dnssec?domainName=example.com", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 54. Update DNSSEC (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "dsDatas": [
      {
         "keyTag": "268",
         "algorithm": "7",
         "digestType": "2",
         "digest": "562..."
      }
   ]
});

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/dnssec?domainName=example.com", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 55. Delete DNSSEC (DELETE)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "DELETE",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/dnssec?domainName=example.com", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 56. Query Transfer Type (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/query-transfer-type?domainName=example.com", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 57. Submit Reseller Transfer (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "domainName": "example.com",
   "registrantUserId": "REG100015",
   "domainType": "standard"
});

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/reseller-transfer", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 58. Submit Registrar Transfer In (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "domainName": "example.com",
   "authInfo": "secretCode123",
   "registrantUserId": "REG100015",
   "registrantContactId": "WNC969630T",
   "administratorContactId": "WNC969630T",
   "technicalContactId": "WNC969630T",
   "billingContactId": "WNC969630T",
   "subscribeProxy": false
});

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/transfer-in", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 59. Get Registrar Transfer In Status (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/transfer-in/status?domainName=example.com", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 60. Get Registrar Transfer Away Status (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/transfer-away/status?domainName=example.com", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 61. Update Registrar Transfer Away Status (PUT)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "approveType": "partner",
   "approve": true,
   "approveRemarks": "Approved by partner"
});

const requestOptions = {
   method: "PUT",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/transfer-away/status/12345", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 62. Get Reseller Transfer Status (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/reseller-transfer/status?domainName=example.com", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 63. Update Reseller Transfer Away Status (PUT)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "approveType": "partner",
   "approve": true,
   "approveRemarks": "Approved by partner"
});

const requestOptions = {
   method: "PUT",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/reseller-transfer/status/12345", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 64. Get Pending Order Info (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/order/info?id=2243", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 65. Get Domain Action Log Info (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/log/info?traceId=TRC9999", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 66. Bundle HK Domain (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "domainName": "example.hk"
});

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/bundle/hk", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 67. Check Free TW Domain Eligibility (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "domainName": "example.tw"
});

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/domain/check-free-tw-domain", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 68. Initiate Domain Broker (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "domainName": "example.com"
});

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/domain/broker/initiate", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 69. Insert Secondhand Domain (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "domainName": "example.com"
});

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/secondhand/insert", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 70. Bulk Domain Registration (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "domainRegistrationList": [
      {
         "domainName": "testbulk1.com",
         "term": 1,
         "nameservers": [
            "ns1.webnic.cc",
            "ns2.webnic.cc"
         ],
         "registrantContactId": "WNC969630T",
         "administratorContactId": "WNC969630T",
         "technicalContactId": "WNC969630T",
         "billingContactId": "WNC969630T",
         "registrantUserId": "REG100015"
      }
   ]
});

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/bulk/register", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 71. Bulk Domain Renewal (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "domainList": [
      {
         "domainName": "test1.com",
         "term": 1
      },
      {
         "domainName": "test2.com",
         "term": 1
      }
   ]
});

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/bulk/renew", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 72. Bulk Replace Contact (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "domainList": [
      "test1.com",
      "test2.com"
   ],
   "contacts": {
      "registrantContactId": "WNC969630T"
   }
});

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/bulk/contact/replace", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 73. Get Bulk Report Overview (GET)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const requestOptions = {
   method: "GET",
   headers: myHeaders,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/bulk/report?taskId=BLK123", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

### 74. Get Bulk Report Details (POST)

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer <YOUR_TOKEN>");
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");

const raw = JSON.stringify({
   "taskId": "BLK123"
});

const requestOptions = {
   method: "POST",
   headers: myHeaders,
   body: raw,
   redirect: "follow"
};

fetch("https://oteapi.webnic.cc/domain/v2/bulk/report/details", requestOptions)
   .then((response) => {
       const contentType = response.headers.get("content-type");
       if (contentType && contentType.includes("application/json")) {
           return response.json();
       }
       return response.blob();
   })
   .then((result) => console.log(result))
   .catch((error) => console.error(error));
```

