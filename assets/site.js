document.addEventListener('DOMContentLoaded', () => {
  // Menu mobile
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Menu déroulant Prestations
  const dropdownToggle = document.querySelector('.nav-dropdown-toggle');
  const dropdown = document.querySelector('.nav-dropdown');

  if (dropdownToggle && dropdown) {
    dropdownToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      const open = dropdown.classList.toggle('open');
      dropdownToggle.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('click', (event) => {
      if (!dropdown.contains(event.target)) {
        dropdown.classList.remove('open');
        dropdownToggle.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        dropdown.classList.remove('open');
        dropdownToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Année automatique
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Formulaire de contact
  const form = document.getElementById('contact-form');

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const subject = encodeURIComponent('Demande de renseignements – Cabinet Pro Santé');
      const body = encodeURIComponent(
        'Nom : ' + data.get('name') +
        '\nStructure : ' + data.get('structure') +
        '\nE-mail : ' + data.get('email') +
        '\nTéléphone : ' + data.get('phone') +
        '\nBesoin : ' + data.get('need') +
        '\n\nMessage :\n' + data.get('message') +
        '\n\nJe confirme ne pas avoir inclus de donnée de santé ou de document patient.'
      );

      const status = document.getElementById('form-status');
      if (status) {
        status.textContent = 'Votre application de messagerie va s’ouvrir avec le message prérempli.';
      }

      window.location.href =
        'mailto:cabinetprosante@gmail.com?subject=' + subject + '&body=' + body;
    });
  }
});
