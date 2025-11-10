// Gallery horizontal scroll on button click
function scrollGallery() {
  const gallery = document.getElementById('scrollGallery');
  gallery.scrollBy({ left: 260, behavior: 'smooth' });
}

// Newsletter signup feedback
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('newsletterForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('Subscribed! Thanks for signing up.');
      form.reset();
    });
  }
});
