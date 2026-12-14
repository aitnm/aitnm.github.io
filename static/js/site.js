// Shared behaviour for all AITONOMY pages: mobile burger menu, footer year, BibTeX copy.
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.navbar-burger').forEach(function (burger) {
    burger.addEventListener('click', function () {
      var target = document.getElementById(burger.dataset.target);
      var open = !burger.classList.contains('is-active');
      burger.classList.toggle('is-active', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (target) target.classList.toggle('is-active', open);
    });
  });

  // dropdowns: on touch screens (no hover) the first tap opens instead of navigating
  var noHover = window.matchMedia && window.matchMedia('(hover: none)').matches;
  document.querySelectorAll('.navbar-item.has-dropdown > .navbar-link').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var wide = window.innerWidth >= 1024;
      if (noHover && wide) {
        var parent = link.parentElement;
        if (!parent.classList.contains('is-active')) {
          e.preventDefault();
          parent.classList.add('is-active');
        }
      }
    });
  });
  document.addEventListener('click', function (e) {
    document.querySelectorAll('.navbar-item.has-dropdown.is-active').forEach(function (dd) {
      if (!dd.contains(e.target)) dd.classList.remove('is-active');
    });
  });

  // close the mobile menu after following an in-page link
  document.querySelectorAll('.navbar-menu a.navbar-item').forEach(function (link) {
    link.addEventListener('click', function () {
      document.querySelectorAll('.navbar-burger, .navbar-menu').forEach(function (el) {
        el.classList.remove('is-active');
      });
    });
  });

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
});

function copyBibTeX() {
  var bibtexElement = document.getElementById('bibtex-code');
  var button = document.querySelector('.copy-bibtex-btn');
  var copyText = button ? button.querySelector('.copy-text') : null;
  if (!bibtexElement || !button || !copyText) return;

  var textToCopy = bibtexElement.textContent.trim();

  var showCopiedState = function () {
    button.classList.add('copied');
    copyText.textContent = 'Cop';
    setTimeout(function () {
      button.classList.remove('copied');
      copyText.textContent = 'Copy';
    }, 2000);
  };

  var fallbackCopy = function () {
    var textArea = document.createElement('textarea');
    textArea.value = textToCopy;
    textArea.style.position = 'fixed';
    textArea.style.left = '-9999px';
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
    showCopiedState();
  };

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(textToCopy).then(showCopiedState).catch(fallbackCopy);
    return;
  }
  fallbackCopy();
}
