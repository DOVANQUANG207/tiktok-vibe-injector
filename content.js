console.log("TikTok Vibe Injector: Đã kết nối!");

let currentStyleElement = null;

function applyTheme(theme) {
    if (currentStyleElement) {
        currentStyleElement.remove();
        currentStyleElement = null;
    }

    if (theme === 'default') return;

    // Lấy URL của file CSS trong tiện ích
    const cssUrl = chrome.runtime.getURL(`themes/${theme}.css`);
    
    // Tải CSS và nhúng thẳng vào <head> để ưu tiên cao nhất
    fetch(cssUrl)
        .then(response => response.text())
        .then(css => {
            currentStyleElement = document.createElement('style');
            currentStyleElement.textContent = css;
            document.head.appendChild(currentStyleElement);
        })
        .catch(err => console.error("Lỗi khi tải theme CSS:", err));
}

// Khởi chạy Theme đã lưu khi tải trang
chrome.storage.local.get(['tiktokTheme'], (result) => {
    const theme = result.tiktokTheme || 'cyberpunk';
    applyTheme(theme);
});

// Lắng nghe thay đổi từ Popup Menu
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "changeTheme") {
        applyTheme(request.theme);
    }
});
