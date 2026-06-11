const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-menu a').forEach((link) => {
  link.addEventListener('click', () => navMenu.classList.remove('active'));
});

function sendToWhatsApp(event) {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const contact = document.getElementById('clientContact').value.trim();
  const message = document.getElementById('message').value.trim();

  const phoneNumber = '6281237965720';
  const text = `Halo Antique Law Office,\n\nNama: ${name}\nKontak: ${contact}\nPesan: ${message}`;
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;

  window.open(url, '_blank');
}
