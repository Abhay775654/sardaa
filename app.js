(function () {
  'use strict';

  var pages = Array.prototype.slice.call(document.querySelectorAll('.page'));
  var progress = document.querySelector('.progress-fill');
  var progressBar = document.querySelector('.progress-track');
  var progressLabel = document.querySelector('.progress-label');
  var backButton = document.querySelector('.back-button');
  var footerNext = document.querySelector('.footer-next');
  var currentPage = 0;
  var labels = ['A NOTE FOR SHRADDHA', 'A PERSONAL NOTE', 'WITH GRATITUDE', 'A THOUGHTFUL HEART', 'THE LOVELY THINGS', 'PHOTO PAUSE', 'LITTLE THANK-YOUS', 'A NEW FRIENDSHIP', 'FROM THE HEART'];

  function showPage(index) {
    currentPage = (index + pages.length) % pages.length;
    pages.forEach(function (page, pageIndex) {
      var isActive = pageIndex === currentPage;
      page.hidden = !isActive;
      page.classList.toggle('is-active', isActive);
      if (isActive) {
        page.setAttribute('aria-hidden', 'false');
        page.querySelectorAll('img[loading="lazy"]').forEach(function (image) {
          image.loading = 'eager';
        });
      } else {
        page.setAttribute('aria-hidden', 'true');
      }
    });

    var percent = ((currentPage + 1) / pages.length) * 100;
    progress.style.width = percent + '%';
    progressBar.setAttribute('aria-valuenow', String(currentPage + 1));
    progressLabel.textContent = labels[currentPage];
    backButton.disabled = currentPage === 0;
    footerNext.hidden = currentPage === pages.length - 1;
    var activePage = pages[currentPage];
    var footerNextLabel = activePage.querySelector('.next-button');
    footerNext.textContent = footerNextLabel && footerNextLabel.textContent.trim() || 'Next →';
    if (footerNextLabel) {
      var arrow = footerNextLabel.querySelector('span');
      if (arrow) {
        footerNext.innerHTML = footerNextLabel.innerHTML;
      }
    }
  }

  document.querySelectorAll('.page .next-button').forEach(function (button) {
    button.addEventListener('click', function () {
      showPage(currentPage + 1);
    });
  });

  footerNext.addEventListener('click', function () {
    if (currentPage < pages.length - 1) showPage(currentPage + 1);
  });

  backButton.addEventListener('click', function () {
    if (currentPage > 0) showPage(currentPage - 1);
  });

  document.querySelector('.replay-button').addEventListener('click', function () {
    showPage(0);
  });

  document.querySelectorAll('.compliment-card, .note-tile').forEach(function (card) {
    card.addEventListener('click', function () {
      var expanded = card.getAttribute('aria-expanded') === 'true';
      card.setAttribute('aria-expanded', String(!expanded));
    });
  });

  var lightbox = document.querySelector('.lightbox');
  var lightboxImage = document.querySelector('.lightbox-image');
  var lightboxCaption = document.querySelector('.lightbox-caption');

  document.querySelectorAll('.gallery-photo').forEach(function (photo) {
    photo.addEventListener('click', function () {
      lightboxImage.src = photo.getAttribute('data-photo');
      lightboxImage.alt = photo.getAttribute('data-alt');
      lightboxCaption.textContent = photo.getAttribute('data-alt');
      lightbox.showModal();
    });
  });

  document.querySelector('.lightbox-close').addEventListener('click', function () {
    lightbox.close();
  });

  lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) lightbox.close();
  });

  document.addEventListener('keydown', function (event) {
    if (lightbox.open) return;
    if (event.key === 'ArrowRight' && currentPage < pages.length - 1) showPage(currentPage + 1);
    if (event.key === 'ArrowLeft' && currentPage > 0) showPage(currentPage - 1);
  });

  showPage(0);
}());
