const defaultAvatar = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQosM3prtK4UTYRUANfeEHS9hRQFfql4Qj-lEDyWnNkBw&s=10";

// 1. تغيير أو حذف الصورة الشخصية
const avatarInput = document.getElementById('pho-input');
const avatarImg = document.getElementById('p-img');

if (avatarInput && avatarImg) {
  avatarInput.addEventListener('change', function () {
    const file = this.files[0];
    if (file) {
      avatarImg.src = URL.createObjectURL(file);
    }
  });
}

function removeAvatar() {
  if (avatarImg && avatarInput) {
    avatarImg.src = defaultAvatar;
    avatarInput.value = '';
  }
}

// 2. تبديل حالة الإشعارات (On / Off)
function toggleNotifications() {
  const checkbox = document.getElementById('notifToggle');
  const pill = document.querySelector('.on-off');
  const statusText = document.getElementById('notifStatusText');

  if (!checkbox || !pill || !statusText) return;

  if (checkbox.checked) {
    pill.classList.remove('off');
    statusText.textContent = 'يعمل (On)';
  } else {
    pill.classList.add('off');
    statusText.textContent = 'متوقف (Off)';
  }
}

// 3. التبديل بين الوضع الفاتح والداكن
function setTheme(mode) {
  if (mode === 'dark') {
    document.body.classList.add('dark');
    document.getElementById('darkBtn').classList.add('selected');
    document.getElementById('lightBtn').classList.remove('selected');
  } else {
    document.body.classList.remove('dark');
    document.getElementById('lightBtn').classList.add('selected');
    document.getElementById('darkBtn').classList.remove('selected');
  }
}