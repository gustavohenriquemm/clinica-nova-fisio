/* ============================================================
   SCRIPT.JS — Clínica Nova Fisio
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // 1. NAVEGAÇÃO ATIVA NO SCROLL
  const navLinks = document.querySelectorAll('.nav a');
  const sections = document.querySelectorAll('section[id]');

  function updateActiveLink() {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
  }
  window.addEventListener('scroll', updateActiveLink, { passive: true });

  // 2. HEADER SOMBRA NO SCROLL
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (!header) return;
    header.style.boxShadow = window.scrollY > 10
      ? '0 10px 30px rgba(14,70,86,0.10)'
      : '0 4px 20px rgba(14,70,86,0.05)';
  }, { passive: true });

  // 3. MENU HAMBURGUER
  const hamburger = document.getElementById('hamburger');
  const nav = document.querySelector('.nav');

  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
      const bars = hamburger.querySelectorAll('span');
      if (isOpen) {
        bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        bars[1].style.opacity = '0';
        bars[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        bars.forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
      }
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.querySelectorAll('span').forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
      });
    });
  }

  // 4. FAQ ACORDEÃO
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('open'));
      document.querySelectorAll('.faq-question').forEach(q => q.setAttribute('aria-expanded', 'false'));

      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 5. ANIMAÇÃO DE ENTRADA SUAVE (respeita modo preview_frame=pc)
  const isPcFrame = /[?&]preview_frame=pc(?:&|$)/.test(window.location.search || '');
  const animTargets = document.querySelectorAll(
    '.esp-card, .serv-card, .equipe-card, .depo-card, .passo, .stat-item, .faq-item'
  );

  if (!isPcFrame && 'IntersectionObserver' in window) {
    const style = document.createElement('style');
    style.textContent = '.nv-anim{opacity:0;transform:translateY(18px);transition:opacity .45s ease,transform .45s ease;}.nv-anim.visible{opacity:1;transform:translateY(0);}';
    document.head.appendChild(style);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    animTargets.forEach((el, i) => {
      el.classList.add('nv-anim');
      el.style.transitionDelay = Math.min(i * 0.03, 0.24) + 's';
      observer.observe(el);
    });
  }

  // 6. FILTRO DE CONSULTA → PRÉ-PREENCHIMENTO DO FORMULÁRIO
  const filterBtn = document.getElementById('btnFilterSearch');
  if (filterBtn) {
    filterBtn.addEventListener('click', () => {
      const servicoSel = document.getElementById('filter-servico');
      const espSel = document.getElementById('filter-especialista');
      const dataInput = document.getElementById('filter-data');
      const unidadeSel = document.getElementById('filter-unidade');

      document.querySelectorAll('.contato-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.contato-panel').forEach(p => p.classList.remove('active'));
      const tabForm = document.querySelector('.contato-tab[data-tab="form"]');
      const panelForm = document.getElementById('tab-form');
      if (tabForm) tabForm.classList.add('active');
      if (panelForm) panelForm.classList.add('active');

      const cfServico = document.getElementById('cf-servico');
      const cfMsg = document.getElementById('cf-msg');
      if (cfServico && servicoSel && servicoSel.value) {
        cfServico.value = servicoSel.value;
      }
      const notes = [];
      if (espSel && espSel.value) notes.push('Especialista: ' + espSel.value);
      if (dataInput && dataInput.value) notes.push('Data preferencial: ' + dataInput.value);
      if (unidadeSel && unidadeSel.value) notes.push('Unidade: ' + unidadeSel.value);
      if (cfMsg && notes.length) {
        cfMsg.value = 'Gostaria de agendar avaliação (' + notes.join(' | ') + ').';
      }

      const contatoSec = document.getElementById('contato-form');
      if (contatoSec) contatoSec.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // 7. FORMULÁRIO → WHATSAPP
  const contatoForm = document.getElementById('contatoForm');
  if (contatoForm) {
    contatoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = document.getElementById('cf-nome').value.trim();
      const tel = document.getElementById('cf-tel').value.trim();
      const servico = document.getElementById('cf-servico').value;
      const msg = document.getElementById('cf-msg').value.trim();

      const texto = [
        `Olá! Meu nome é *${nome}*.`,
        tel ? `Meu telefone: *${tel}*` : '',
        servico ? `Serviço de interesse: *${servico}*` : '',
        msg ? `Mensagem: ${msg}` : '',
      ].filter(Boolean).join('\n');

      const numero = '5511999998888';
      window.open(`https://wa.me/${numero}?text=${encodeURIComponent(texto)}`, '_blank');
    });
  }

  // 8. ABAS DA SEÇÃO CONTATO
  document.querySelectorAll('.contato-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.contato-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.contato-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById('tab-' + tab.dataset.tab);
      if (target) target.classList.add('active');
    });
  });

  // 9. BOTÕES AGENDAR CONSULTA → ABA DO FORMULÁRIO
  document.querySelectorAll('.btn-agendar').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.contato-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.contato-panel').forEach(p => p.classList.remove('active'));
      const tabForm = document.querySelector('.contato-tab[data-tab="form"]');
      const panelForm = document.getElementById('tab-form');
      if (tabForm) tabForm.classList.add('active');
      if (panelForm) panelForm.classList.add('active');
    });
  });
});
