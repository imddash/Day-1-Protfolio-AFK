document.querySelector('#inquiry').addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.querySelector('#name').value;
  const email = document.querySelector('#email').value;
  const message = document.querySelector('#message').value;
  const body = `Name: ${name}
Email: ${email}

${message}`;
  window.location.href = 'mailto:dipandash03@gmail.com?subject=' + encodeURIComponent('Portfolio inquiry from ' + name) + '&body=' + encodeURIComponent(body);
});
