
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});


document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault(); 

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;


    if (!name || !email || !message) {
        document.querySelector('.form-message').textContent = 'All fields are required!';
        document.querySelector('.form-message').style.color = 'red';
    } else {
        document.querySelector('.form-message').textContent = 'Message sent successfully!';
        document.querySelector('.form-message').style.color = 'green';
    }
});
