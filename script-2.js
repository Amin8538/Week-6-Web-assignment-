// Toggle dark mode
document.getElementById('toggle-mode').addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// FAQ toggle
const faqToggles = document.getElementsByClassName('faq-toggle');
for (let i = 0; i < faqToggles.length; i++) {
    faqToggles[i].addEventListener('click', () => {
        const faqContent = faqToggles[i].nextElementSibling;
        faqContent.style.display = faqContent.style.display === 'block' ? 'none' : 'block';
    });
}

// Counter
let count = 0;
document.getElementById('increment').addEventListener('click', () => {
    count++;
    document.getElementById('count').innerText = count;
});
document.getElementById('decrement').addEventListener('click', () => {
    count--;
    document.getElementById('count').innerText = count;
});

// Form validation
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    let valid = true;

    if (name.trim() === '') {
        document.getElementById('name-error').innerText = 'Please enter your name';
        valid = false;
    } else {
        document.getElementById('name-error').innerText = '';
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
        document.getElementById('email-error').innerText = 'Please enter a valid email address';
        valid = false;
    } else {
        document.getElementById('email-error').innerText = '';
    }

    if (password.length < 8) {
        document.getElementById('password-error').innerText = 'Password must be at least 8 characters long';
        valid = false;
    } else {
        document.getElementById('password-error').innerText = '';
    }

    if (valid) {
        // Submit the form
        console.log('Form submitted successfully');
    }
});
