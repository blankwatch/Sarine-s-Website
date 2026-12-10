document.querySelectorAll('.art-piece').forEach((piece) => {
  const originalArtwork = piece.querySelector('.artwork');
  if (!piece.dataset.imageSrc) return;

  const savedImage = document.createElement('img');
  savedImage.className = 'artwork saved-artwork';
  savedImage.src = piece.dataset.imageSrc;
  savedImage.alt = originalArtwork.getAttribute('aria-label');
  originalArtwork.replaceWith(savedImage);
});

const contactToggle = document.querySelector('.contact-toggle');
const emailReveal = document.querySelector('.email-reveal');

contactToggle.addEventListener('click', () => {
  const isExpanded = contactToggle.getAttribute('aria-expanded') === 'true';
  contactToggle.setAttribute('aria-expanded', String(!isExpanded));
  emailReveal.hidden = isExpanded;
});