// Mobile menu: show/hide links when the ☰ button is tapped
var btn = document.getElementById('menuBtn');
var nav = document.getElementById('nav');
btn.addEventListener('click', function () { nav.classList.toggle('open'); });

// Inquiry form: opens WhatsApp with the message already typed
var form = document.getElementById('inquiryForm');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('name').value.trim();
    var item = document.getElementById('item').value.trim();
    if (!name || !item) { document.getElementById('note').textContent = 'Please fill in your name and the product.'; return; }
    var msg = 'Hello Gaurav Kirana Store, I am ' + name + '. Do you have ' + item + ' in stock?';
    window.open('https://wa.me/919589636806?text=' + encodeURIComponent(msg), '_blank');
    document.getElementById('note').textContent = 'Opening WhatsApp...';
  });
}
