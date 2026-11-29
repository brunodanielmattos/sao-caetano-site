console.log("Site São Caetano carregado");

/* ================= BOTÃO HERO ================= */
const button = document.querySelector('.overlay button');

if (button) {
  button.addEventListener('click', () => {
    alert("Ir para página de história");
  });
}

/* ================= MENU MOBILE ================= */
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
  });
}

/* ================= FECHAR MENU AO CLICAR ================= */
const links = document.querySelectorAll('.nav a');

links.forEach(link => {
  link.addEventListener('click', () => {
    if (nav) nav.classList.remove('active');
  });
});

/* ================= ELEMENTOS ================= */
const header = document.querySelector('header');
const items = document.querySelectorAll('.timeline-item');
const timeline = document.querySelector('.timeline');

/* ================= SCROLL (TUDO EM UM) ================= */
window.addEventListener('scroll', () => {

  /* HEADER */
  if (header) {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  /* ANIMAÇÃO TIMELINE */
  items.forEach(item => {
    const top = item.getBoundingClientRect().top;

    if (top < window.innerHeight - 100) {
      item.classList.add('show');
    }
  });

});

const idols = document.querySelectorAll('.idol-item');

window.addEventListener('scroll', () => {
  idols.forEach(item => {
    const top = item.getBoundingClientRect().top;

    if (top < window.innerHeight - 80) {
      item.classList.add('show');
    }
  });
});


/* ========================================
   PRELOADER - SÃO CAETANO
======================================== */

const sitePreloader = document.getElementById('sitePreloader');

if (sitePreloader) {

    const crests = sitePreloader.querySelectorAll('.preloader-crest .crest');
    const progressBar = sitePreloader.querySelector('.preloader-progress-bar');
    const percentage = sitePreloader.querySelector('.preloader-percentage');

    let currentCrest = 0;
    let progress = 0;

    const startTime = Date.now();
    const minimumDuration = 3000;

    // Alternância dos escudos
const crestInterval = setInterval(() => {

    // Para no último escudo
    if (currentCrest >= crests.length - 1) {
        clearInterval(crestInterval);
        return;
    }

    crests[currentCrest].classList.remove('active');

    currentCrest++;

    crests[currentCrest].classList.add('active');

}, 550);

    // Atualização da barra de carregamento
    const progressInterval = setInterval(() => {

        if (progress < 90) {

            progress += 1;

            progressBar.style.width = progress + '%';
            percentage.textContent = progress + '%';

        }

    }, 25);

    // Finalização do preloader
    function finishPreloader() {

        const elapsed = Date.now() - startTime;
        const remainingTime = Math.max(0, minimumDuration - elapsed);

        setTimeout(() => {

    clearInterval(progressInterval);

    progressBar.style.width = '100%';
    percentage.textContent = '100%';

    setTimeout(() => {

        clearInterval(crestInterval);

        // Ativa as três faixas de impacto
        document.querySelectorAll('.sc-impacto-faixa').forEach(faixa => {
            faixa.classList.add('sc-impacto-ativo');
        });

        // Retira o preloader da tela
        sitePreloader.classList.add('is-hidden');

        // Remove o preloader após a animação
        setTimeout(() => {
            sitePreloader.remove();
        }, 1300);

    }, 400);

}, remainingTime);

    }

    // Aguarda o carregamento completo da página
    if (document.readyState === 'complete') {

        finishPreloader();

    } else {

        window.addEventListener('load', finishPreloader, { once: true });

    }

}
