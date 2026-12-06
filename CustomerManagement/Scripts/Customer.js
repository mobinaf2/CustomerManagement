
// ========================================
// متغیرهای اصلی پروژه
// ========================================

let allCustomers = [];
let editingCustomerId = null;

let currentPage = 1;
const pageSize = 10;


// ========================================
// اجرای اولیه پس از بارگذاری صفحه
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    loadCustomers();

});


// ========================================
// دریافت مشتریان از API
// ========================================

async function loadCustomers() {

    const tableBody = document.getElementById("customerTableBody");

    tableBody.innerHTML = `
        <tr>
            <td colspan="7" style="text-align:center;">
                در حال دریافت اطلاعات...
            </td>
        </tr>
    `;

    try {

        const response = await fetch("/api/customer");

        if (!response.ok) {
            throw new Error("خطا در دریافت اطلاعات مشتریان");
        }

        const customers = await response.json();

        // ذخیره اطلاعات اصلی مشتریان
        allCustomers = customers;

        // شروع از صفحه اول
        currentPage = 1;

        // نمایش اطلاعات با فیلتر و مرتب سازی
        filterAndSortCustomers();

    }
    catch (error) {

        console.error(error);

        tableBody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align:center; color:red;">
                    دریافت اطلاعات با خطا مواجه شد.
                </td>
            </tr>
        `;

        document.getElementById("pagination").innerHTML = "";

    }

}


// ========================================
// نمایش مشتریان در جدول
// ========================================

function displayCustomers(customers) {

    const tableBody = document.getElementById("customerTableBody");

    tableBody.innerHTML = "";

    const pagination = document.getElementById("pagination");

    // بررسی خالی بودن لیست
    if (customers.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align:center;">
                    مشتری‌ای پیدا نشد.
                </td>
            </tr>
        `;

        pagination.innerHTML = "";

        return;
    }

    // محاسبه تعداد صفحات
    const totalPages = Math.ceil(customers.length / pageSize);

    // بررسی معتبر بودن شماره صفحه
    if (currentPage > totalPages) {
        currentPage = totalPages;
    }

    // محاسبه محدوده اطلاعات صفحه
    const startIndex = (currentPage - 1) * pageSize;

    const endIndex = startIndex + pageSize;

    // جدا کردن اطلاعات صفحه فعلی
    const paginatedCustomers = customers.slice(startIndex, endIndex);


    // پیمایش مشتریان صفحه فعلی
    paginatedCustomers.forEach(customer => {

        const row = document.createElement("tr");

        const customerId = customer.customerId ?? customer.CustomerId;
        const fullName = customer.fullName ?? customer.FullName;
        const mobile = customer.mobile ?? customer.Mobile;
        const address = customer.address ?? customer.Address;
        const createdAt = customer.createdAt ?? customer.CreatedAt;
        const isActive = customer.isActive ?? customer.IsActive;

        row.innerHTML = `
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td>
                <button type="button" class="btn-edit"
                        data-id="${customerId}">
                    ویرایش
                </button>

                <button type="button" class="btn-delete"
                        data-id="${customerId}">
                    حذف
                </button>
            </td>
        `;

        // قرار دادن اطلاعات مشتری
        row.cells[0].textContent = customerId;
        row.cells[1].textContent = fullName || "";
        row.cells[2].textContent = mobile || "";
        row.cells[3].textContent = address || "";
        row.cells[4].textContent = formatDate(createdAt);

        row.cells[5].textContent = isActive ? "فعال" : "غیرفعال";

        row.cells[5].className = isActive
            ? "status active"
            : "status inactive";

        tableBody.appendChild(row);

    });

    // ساخت دکمه‌های صفحه‌بندی
    renderPagination(totalPages, customers.length);

}


// ========================================
// ساخت صفحه‌بندی
// ========================================

function renderPagination(totalPages, totalItems) {

    const pagination = document.getElementById("pagination");

    pagination.innerHTML = "";

    // دکمه صفحه قبل
    const previousButton = document.createElement("button");

    previousButton.textContent = "قبلی";

    previousButton.disabled = currentPage === 1;

    previousButton.dataset.page = currentPage - 1;

    pagination.appendChild(previousButton);


    // ساخت شماره صفحات
    for (let i = 1; i <= totalPages; i++) {

        const button = document.createElement("button");

        button.textContent = i;

        button.dataset.page = i;

        if (i === currentPage) {
            button.classList.add("active");
        }

        pagination.appendChild(button);

    }


    // دکمه صفحه بعد
    const nextButton = document.createElement("button");

    nextButton.textContent = "بعدی";

    nextButton.disabled = currentPage === totalPages;

    nextButton.dataset.page = currentPage + 1;

    pagination.appendChild(nextButton);


    // نمایش تعداد کل مشتریان
    const info = document.createElement("span");

    info.className = "pagination-info";

    info.textContent = "تعداد کل مشتری‌ها: " + totalItems;

    pagination.appendChild(info);

}


// ========================================
// کلیک روی دکمه‌های صفحه‌بندی
// ========================================

document.getElementById("pagination")
    .addEventListener("click", function (event) {

        const button = event.target.closest("button[data-page]");

        if (!button || button.disabled) {
            return;
        }

        currentPage = Number(button.dataset.page);

        filterAndSortCustomers();

    });


// ========================================
// تبدیل تاریخ
// ========================================

function getTimestamp(dateValue) {

    if (!dateValue) return 0;

    const match = String(dateValue).match(/\/Date\((\d+)\)\//);

    const date = match
        ? new Date(Number(match[1]))
        : new Date(dateValue);

    return isNaN(date.getTime()) ? 0 : date.getTime();

}


function formatDate(dateValue) {

    if (!dateValue) return "-";

    const timestamp = getTimestamp(dateValue);

    if (!timestamp) return "-";

    return new Date(timestamp).toLocaleDateString("fa-IR");

}


// ========================================
// دریافت عناصر فرم
// ========================================

const showCreateFormBtn = document.getElementById("showCreateFormBtn");

const cancelFormBtn = document.getElementById("cancelFormBtn");

const customerForm = document.getElementById("customerForm");

const saveCustomerBtn = document.getElementById("saveCustomerBtn");

const formMessage = document.getElementById("formMessage");


// ========================================
// نمایش فرم ثبت مشتری جدید
// ========================================

showCreateFormBtn.addEventListener("click", function () {

    editingCustomerId = null;

    customerForm.reset();

    customerForm.querySelector("h3").textContent = "ثبت مشتری جدید";

    saveCustomerBtn.textContent = "ثبت مشتری";

    formMessage.style.display = "none";

    customerForm.hidden = false;

});


// ========================================
// بستن فرم
// ========================================

cancelFormBtn.addEventListener("click", function () {

    customerForm.hidden = true;

    customerForm.reset();

    editingCustomerId = null;

    customerForm.querySelector("h3").textContent = "ثبت مشتری جدید";

    saveCustomerBtn.textContent = "ثبت مشتری";

    formMessage.style.display = "none";

});


// ========================================
// ثبت و ویرایش مشتری
// ========================================

customerForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    // خواندن اطلاعات فرم
    const fullName = document.getElementById("fullName").value.trim();

    const mobile = document.getElementById("mobile").value.trim();

    const address = document.getElementById("address").value.trim();

    const isActive = document.getElementById("isActive").value === "true";


    // اعتبارسنجی نام
    if (!fullName) {

        showFormMessage("وارد کردن نام مشتری الزامی است", "error");

        return;

    }


    // اعتبارسنجی موبایل
    if (!mobile) {

        showFormMessage("وارد کردن شماره موبایل الزامی است", "error");

        return;

    }


    const mobilePattern = /^09\d{9}$/;

    if (!mobilePattern.test(mobile)) {

        showFormMessage(
            "شماره موبایل باید ۱۱ رقم باشد و با ۰۹ شروع شود",
            "error"
        );

        return;

    }


    // ساخت آبجکت مشتری
    const customer = {

        FullName: fullName,

        Mobile: mobile,

        Address: address,

        IsActive: isActive

    };


    try {

        saveCustomerBtn.disabled = true;

        saveCustomerBtn.textContent = "در حال ذخیره...";

        formMessage.style.display = "none";


        // تشخیص ثبت یا ویرایش
        const url = editingCustomerId
            ? "/api/customer/" + editingCustomerId
            : "/api/customer";

        const method = editingCustomerId ? "PUT" : "POST";


        // ارسال درخواست به API
        const response = await fetch(url, {

            method: method,

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(customer)

        });


        // بررسی پاسخ سرور
        if (!response.ok) {

            const errorText = await response.text();

            showFormMessage(
                "خطا در ذخیره اطلاعات: " + errorText,
                "error"
            );

            return;

        }


        // پیام موفقیت
        const successMessage = editingCustomerId
            ? "اطلاعات مشتری با موفقیت ویرایش شد."
            : "مشتری با موفقیت ثبت شد.";


        // پاک کردن فرم
        customerForm.reset();

        editingCustomerId = null;

        customerForm.hidden = true;

        customerForm.querySelector("h3").textContent = "ثبت مشتری جدید";


        // دریافت مجدد اطلاعات
        await loadCustomers();

        alert(successMessage);

    }
    catch (error) {

        console.error(error);

        showFormMessage(error.message, "error");

    }
    finally {

        saveCustomerBtn.disabled = false;

        saveCustomerBtn.textContent = editingCustomerId
            ? "ذخیره تغییرات"
            : "ثبت مشتری";

    }

});


// ========================================
// نمایش پیام فرم
// ========================================

function showFormMessage(message, type) {

    const messageElement = document.getElementById("formMessage");

    messageElement.textContent = message;

    messageElement.className = "form-message " + type;

}


// ========================================
// ویرایش و حذف مشتری با استفاده از Event Delegation برای جلوگیری از  نوشتن event
// ========================================

document.getElementById("customerTableBody")
    .addEventListener("click", async function (event) {

        // تشخیص دکمه کلیک شده
        const editButton = event.target.closest(".btn-edit");

        const deleteButton = event.target.closest(".btn-delete");


        // ====================================
        // ویرایش مشتری
        // ====================================

        if (editButton) {

            const id = editButton.dataset.id;

            try {

                const response = await fetch("/api/customer/" + id);

                if (!response.ok) {
                    throw new Error("دریافت اطلاعات مشتری ناموفق بود.");
                }

                const customer = await response.json();

                editingCustomerId = id;


                document.getElementById("fullName").value =
                    customer.fullName ?? customer.FullName;

                document.getElementById("mobile").value =
                    customer.mobile ?? customer.Mobile;

                document.getElementById("address").value =
                    customer.address ?? customer.Address ?? "";

                const active = customer.isActive ?? customer.IsActive;

                document.getElementById("isActive").value = String(active);


                customerForm.querySelector("h3").textContent =
                    "ویرایش اطلاعات مشتری";

                saveCustomerBtn.textContent = "ذخیره تغییرات";

                formMessage.style.display = "none";

                customerForm.hidden = false;

                customerForm.scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

            }
            catch (error) {

                console.error(error);

                alert(error.message);

            }

            return;

        }


        // ====================================
        // حذف مشتری
        // ====================================

        if (deleteButton) {

            const id = deleteButton.dataset.id;

            const confirmDelete = confirm(
                "آیا از حذف این مشتری اطمینان دارید؟"
            );

            if (!confirmDelete) {
                return;
            }

            try {

                const response = await fetch("/api/customer/" + id, {

                    method: "DELETE"

                });

                if (!response.ok) {
                    throw new Error("حذف مشتری ناموفق بود.");
                }

                alert("مشتری با موفقیت حذف شد.");

                await loadCustomers();

            }
            catch (error) {

                console.error(error);

                alert(error.message);

            }

        }

    });


// ========================================
// جست‌وجو و مرتب‌سازی
// ========================================

const searchInput = document.getElementById("searchInput");

const sortCustomers = document.getElementById("sortCustomers");


// تابع مشترک جست‌وجو و مرتب‌سازی
function filterAndSortCustomers() {

    const searchText = searchInput.value.trim().toLowerCase();

    const sortType = sortCustomers.value;


    // فیلتر مشتریان
    let result = allCustomers.filter(function (customer) {

        const fullName = (
            customer.FullName || customer.fullName || ""
        ).toLowerCase();

        const mobile = (
            customer.Mobile || customer.mobile || ""
        ).toLowerCase();

        return fullName.includes(searchText) ||
            mobile.includes(searchText);

    });


    // مرتب سازی مشتریان
    result.sort(function (a, b) {

        const dateA = getTimestamp(a.CreatedAt || a.createdAt);

        const dateB = getTimestamp(b.CreatedAt || b.createdAt);

        if (sortType === "newest") {

            return dateB - dateA;

        }

        return dateA - dateB;

    });


    // نمایش نتایج
    displayCustomers(result);

}


// اجرای جست‌وجو
searchInput.addEventListener("input", function () {

    currentPage = 1;

    filterAndSortCustomers();

});


// اجرای مرتب سازی
sortCustomers.addEventListener("change", function () {

    currentPage = 1;

    filterAndSortCustomers();

});
