
document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'), nav=document.querySelector('.nav-links');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
 const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
 const form=document.getElementById('contact-form');
 if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent('Demande de renseignements – Cabinet Pro Santé');const body=encodeURIComponent(
 'Nom : '+d.get('name')+'\nStructure : '+d.get('structure')+'\nE-mail : '+d.get('email')+'\nTéléphone : '+d.get('phone')+'\nBesoin : '+d.get('need')+'\n\nMessage :\n'+d.get('message')+'\n\nJe confirme ne pas avoir inclus de donnée de santé ou de document patient.'
 );document.getElementById('form-status').textContent='Votre application de messagerie va s’ouvrir avec le message prérempli.';window.location.href='mailto:cabinetprosante@gmail.com?subject='+subject+'&body='+body;});}
});
