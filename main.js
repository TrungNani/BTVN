const userData = {
            name: "Lê Quách Hoài Trung",
            title: "Sinh Viên ĐH Khoa Học Tự Nhiên",
            bio: "Chỉ để làm ra 1 chiếc web đơn giản ^^ phần widget lấy API khó quá nên em chịu thua ạ :(",
            skills: ["Chơi Game", "Nấu Ăn", "Du Lịch", "Xem phim", "Nghe Nhạc"],
            contactEmail: "lequachhoaitrung@gmail.com"
        };
function updateProfile() {
           // 1. Cập nhật thông tin cá nhân
            document.getElementById('user-name').textContent = userData.name;
            document.getElementById('user-title').textContent = userData.title;
            document.getElementById('user-bio').textContent = userData.bio;

            // 2. Cập nhật danh sách kỹ năng
            const skillList = document.getElementById('skill-list');
            skillList.innerHTML = ''; 

            userData.skills.forEach(skill => {
                const span = document.createElement('span');
                span.className = "skill-tag"; 
                span.textContent = skill;
                skillList.appendChild(span);
            });
        }
        const messageBox = document.getElementById('message-box');
        const messageContent = document.getElementById('message-content');

        /**
         * Hiển thị hộp thông báo tùy chỉnh.
         * @param {string} message - Nội dung thông báo.
         */
        function showMessageBox(message) {
            const messageText = document.getElementById('message-text');
            messageText.textContent = message;
            
            // Thêm class để hiển thị modal (CSS: display: flex)
            messageBox.classList.add('is-visible');
        }

        /**
         * Ẩn hộp thông báo tùy chỉnh.
         */
        window.closeMessageBox = function() {
            // Bắt đầu chuyển đổi ngược (scale down, fade out)
            messageContent.style.transform = 'scale(0.9)';
            messageContent.style.opacity = '0';
            
            // Ẩn box hoàn toàn sau khi chuyển đổi kết thúc (300ms)
            setTimeout(() => {
                messageBox.classList.remove('is-visible');
                // Đảm bảo reset lại style để lần hiển thị sau có thể chạy lại transition
                messageContent.style.transform = '';
                messageContent.style.opacity = '';
            }, 300); 
        }
        document.getElementById('contact-button').addEventListener('click', () => {
            const message = `Cảm ơn bạn đã quan tâm! Email liên hệ của tôi là: ${userData.contactEmail}`;
            showMessageBox(message);
        });

        // Khởi tạo hồ sơ khi toàn bộ trang web được tải
        window.onload = updateProfile;