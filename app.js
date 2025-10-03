function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const hamburgerIcon = document.getElementById('hamburger-icon');
    const closeIcon = document.getElementById('close-icon');

    mobileMenu.classList.toggle('hidden');
    mobileMenu.classList.toggle('flex');
    hamburgerIcon.classList.toggle('hidden');
    closeIcon.classList.toggle('hidden');
}

function openLoginModal() {
    document.getElementById('loginModal').classList.remove('hidden');
    document.getElementById('loginModal').classList.add('flex');
    switchTab('login');
}

function closeLoginModal() {
    document.getElementById('loginModal').classList.add('hidden');
    document.getElementById('loginModal').classList.remove('flex');
}

function openFeedbackModal() {
    document.getElementById('feedbackModal').classList.remove('hidden');
    document.getElementById('feedbackModal').classList.add('flex');
}

function closeFeedbackModal() {
    document.getElementById('feedbackModal').classList.add('hidden');
    document.getElementById('feedbackModal').classList.remove('flex');
}

function switchTab(tab) {
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    if (tab === 'login') {
        loginTab.classList.add('font-bold', 'border-white', 'text-white', 'border-b-2');
        loginTab.classList.remove('text-white/70', 'font-medium');
        registerTab.classList.remove('font-bold', 'border-white', 'text-white', 'border-b-2');
        registerTab.classList.add('text-white/70', 'font-medium');
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
    } else {
        registerTab.classList.add('font-bold', 'border-white', 'text-white', 'border-b-2');
        registerTab.classList.remove('text-white/70', 'font-medium',);
        loginTab.classList.remove('font-bold', 'border-white', 'text-white', 'border-b-2');
        loginTab.classList.add('text-white/70', 'font-medium');
        registerForm.classList.remove('hidden');
        loginForm.classList.add('hidden');
    }
}

document.addEventListener('click', function (event) {
    const loginModal = document.getElementById('loginModal');
    const feedbackModal = document.getElementById('feedbackModal');

    if (event.target === loginModal) {
        closeLoginModal();
    }
    if (event.target === feedbackModal) {
        closeFeedbackModal();
    }
});

AOS.init();