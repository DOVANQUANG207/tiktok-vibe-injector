document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.theme-btn');

    // Tải theme đã lưu
    chrome.storage.local.get(['tiktokTheme'], (result) => {
        const currentTheme = result.tiktokTheme || 'cyberpunk';
        buttons.forEach(btn => {
            if (btn.dataset.theme === currentTheme) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    });

    // Lắng nghe sự kiện click
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const theme = btn.dataset.theme;
            
            // Cập nhật giao diện nút
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Lưu cài đặt
            chrome.storage.local.set({ tiktokTheme: theme });

            // Gửi tin nhắn đến tab TikTok đang mở để đổi theme ngay lập tức
            chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
                if (tabs[0].url.includes("tiktok.com")) {
                    chrome.tabs.sendMessage(tabs[0].id, {action: "changeTheme", theme: theme});
                }
            });
        });
    });
});
