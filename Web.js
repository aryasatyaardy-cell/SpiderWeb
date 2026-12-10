const WelcomeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('WelcomeShown');
            entry.target.classList.remove('HiddenWelcome');
        } else {
            entry.target.classList.add('HiddenWelcome');
            entry.target.classList.remove('WelcomeShown');
        }
    });
});

const WelcomeElements = document.querySelectorAll('.HiddenWelcome');
WelcomeElements.forEach((el) => WelcomeObserver.observe(el));