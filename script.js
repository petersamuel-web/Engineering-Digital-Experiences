const showBtn = document.getElementById('showBtn');
const container = document.getElementById('mainContainer');
const aboutText = document.getElementById('aboutText');
const socialBox = document.getElementById('socialBox');
const profileImg = document.getElementById('profileImg');
const overlay = document.getElementById('overlay');

showBtn.addEventListener('click', () => {
    // تغيير الخلفية
    container.style.background = "url('images/bg2.jpg') center/cover no-repeat";
    
    // Overlay أقوى
    overlay.style.background = "rgba(0,0,0,0.6)";

    // Animate Profile Image
    profileImg.style.transform = "scale(1.05) translateY(20px)";

    // Show About Text
    aboutText.style.opacity = "1";
    aboutText.style.transform = "translateY(0)";

    // Show Social Box
    socialBox.style.opacity = "1";
    socialBox.style.transform = "translateX(0)";
});