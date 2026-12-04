// ===== 공식 위촉 · 인증 현황 (회전 카드) =====
// 새 증명서 추가: images/certs/ 에 사진(이름.jpg, 이름-s.jpg)을 넣고 아래 목록에 한 줄 추가하세요.
// who: 'yoo'(유상건) / 'shin'(신혜경), start: 시작 연월(정렬용, 최신이 먼저 나옵니다)
const CERTS = [
  { img: 'shin-16', who: 'shin', start: '2026-12', title: '성희롱·성폭력·스토킹 고충심의위원회 위원', org: '서울지방고용노동청 서울북부지청', period: '2026.12 ~ 2027.12' },
  { img: 'shin-04', who: 'shin', start: '2026-07', title: '정보공개심의회 외부위원', org: '서울지방고용노동청 서울북부지청', period: '2026.07 ~ 2028.07' },
  { img: 'yoo-07',  who: 'yoo',  start: '2026-07', title: 'ADR·노동연구소 노무사비전실 연구위원', org: '한국공인노무사회', period: '2026.07 ~ 2026.12' },
  { img: 'yoo-08',  who: 'yoo',  start: '2026-04', title: '서울특별시 노동권리보호관', org: '서울특별시', period: '2026.04 ~ 2028.04' },
  { img: 'shin-05', who: 'shin', start: '2026-02', title: '청소년 노동인권교육 강사', org: '서울노동권익센터', period: '2026.02 ~ 2026.12' },
  { img: 'yoo-12',  who: 'yoo',  start: '2026-02', title: '청소년 노동인권교육 강사', org: '서울노동권익센터', period: '2026.02 ~ 2026.12' },
  { img: 'shin-07', who: 'shin', start: '2025-04', title: '직장 내 괴롭힘 판단 전문위원회 위원', org: '서울지방고용노동청 서울관악지청', period: '2025.04 ~ 2027.04' },
  { img: 'shin-01', who: 'shin', start: '2025-04', title: '자문위원', org: '서울노동권익센터', period: '2025.04 ~ 2026.12' },
  { img: 'yoo-03',  who: 'yoo',  start: '2025-03', title: '스포츠공정위원회 위원', org: '대한요트협회', period: '2025 ~ 2026' },
  { img: 'yoo-06',  who: 'yoo',  start: '2025-02', title: '검찰시민위원회 위원', org: '서울고등검찰청', period: '2025.02 ~ 2027.02' },
  { img: 'yoo-01',  who: 'yoo',  start: '2025-01', title: '코참경영상담센터 전문상담위원', org: '서울상공회의소', period: '2025.01 ~ 2025.12' },
  { img: 'shin-03', who: 'shin', start: '2024-07', title: '노사민정협의회 위원', org: '서울특별시 강동구', period: '2024.07 ~ 2026.07' },
  { img: 'yoo-04',  who: 'yoo',  start: '2024-06', title: "'노무사 미래 대책 회의' 위원", org: '한국공인노무사회', period: '2024.06 위촉' },
  { img: 'shin-02', who: 'shin', start: '2024-05', title: '신고포상금 지급결정 심의위원회 심사위원', org: '서울지방고용노동청 서울북부지청', period: '2024.05 ~ 2027.04' },
  { img: 'shin-08', who: 'shin', start: '2024-04', title: '서울특별시 노동권리보호관', org: '서울특별시', period: '2024.04 ~ 2026.04' },
  { img: 'yoo-05',  who: 'yoo',  start: '2024-04', title: '서울특별시 노동권리보호관', org: '서울특별시', period: '2024.04 ~ 2026.04' },
  { img: 'yoo-10',  who: 'yoo',  start: '2024-03', title: '청년위원회 위원장 (임명)', org: '한국공인노무사회', period: '2024.03 임명' },
  { img: 'shin-06', who: 'shin', start: '2023-04', title: '직장 내 괴롭힘 판단 전문위원회 위원', org: '서울지방고용노동청 서울관악지청', period: '2023.04 ~ 2025.04' },
  { img: 'yoo-13',  who: 'yoo',  start: '2023-02', title: '검찰시민위원회 위원', org: '서울고등검찰청', period: '2023.02 ~ 2025.02' },
  { img: 'yoo-02',  who: 'yoo',  start: '2023-01', title: '전문상담위원', org: '국민권익위원회', period: '2023.01 ~ 2024.12' },
  { img: 'yoo-11',  who: 'yoo',  start: '2020-11', title: '전문상담위원', org: '국민권익위원회', period: '2020.11 ~ 2020.12' },
  { img: 'yoo-09',  who: 'yoo',  start: '2020-04', title: '서울특별시 노동권리보호관', org: '서울특별시', period: '2020.04 ~ 2022.04' },
  { img: 'yoo-26',  who: 'yoo',  start: '2026-01', title: 'for청년멘토단 멘토', org: '서울청년센터 영등포', period: '2026.01 ~ 2026.12' },
  { img: 'yoo-25',  who: 'yoo',  start: '2025-03', title: '직업계고 현장실습 학교 전담 노무사', org: '교육부', period: '2025.03 ~ 2026.02' },
  { img: 'shin-15', who: 'shin', start: '2025-03', title: '직업계고 현장실습 학교 전담 노무사', org: '교육부', period: '2025.03 ~ 2026.02' },
  { img: 'yoo-17',  who: 'yoo',  start: '2025-03', title: '동작구상공회 이사', org: '서울상공회의소', period: '2025.03 위촉' },
  { img: 'yoo-16',  who: 'yoo',  start: '2025-02', title: '제4기 용산구 청년정책네트워크 위원', org: '서울특별시 용산구', period: '2025.02 ~ 2026.12' },
  { img: 'yoo-18',  who: 'yoo',  start: '2024-03', title: '직업계고 현장실습 학교 전담 노무사', org: '교육부', period: '2024.03 ~ 2025.02' },
  { img: 'shin-13', who: 'shin', start: '2024-03', title: '직업계고 현장실습 학교 전담 노무사', org: '교육부', period: '2024.03 ~ 2025.02' },
  { img: 'yoo-23',  who: 'yoo',  start: '2023-03', title: '서울시 교육청 노동인권 강사', org: '동남권 서울특별시 노동자종합지원센터', period: '2023.03 ~ 2023.12' },
  { img: 'shin-14', who: 'shin', start: '2023-03', title: '서울시 교육청 노동인권 강사', org: '동남권 서울특별시 노동자종합지원센터', period: '2023.03 ~ 2023.12' },
  { img: 'yoo-20',  who: 'yoo',  start: '2022-04', title: '서울특별시 노동권리보호관', org: '서울특별시', period: '2022.04 ~ 2024.04' },
  { img: 'shin-10', who: 'shin', start: '2022-04', title: '서울특별시 노동권리보호관', org: '서울특별시', period: '2022.04 ~ 2024.04' },
  { img: 'shin-09', who: 'shin', start: '2022-04', title: '노동인권교육 강사', org: '동북권 서울특별시 노동자종합지원센터', period: '2022.04 ~ 2022.12' },
  { img: 'yoo-22',  who: 'yoo',  start: '2022-03', title: '서울시 교육청 노동인권교육 강사', org: '동북권 서울특별시 노동자종합지원센터', period: '2022.03 ~ 2022.12' },
  { img: 'yoo-21',  who: 'yoo',  start: '2022-03', title: '노동법률 상담노무사', org: '동북권 서울특별시 노동자종합지원센터', period: '2022.03 ~ 2022.12' },
  { img: 'yoo-14',  who: 'yoo',  start: '2022-03', title: '직업계고 현장실습 학교 전담 노무사', org: '교육부', period: '2022.03 ~ 2023.02' },
  { img: 'yoo-15',  who: 'yoo',  start: '2022-02', title: '서울특별시 마을노무사', org: '서울특별시', period: '2022.02 ~ 2024.04' },
  { img: 'shin-11', who: 'shin', start: '2022-02', title: '서울특별시 마을노무사', org: '서울특별시', period: '2022.02 ~ 2024.04' },
  { img: 'yoo-19',  who: 'yoo',  start: '2021-04', title: '서울시 교육청 노동인권교육 강사', org: '동북권 서울특별시 노동자종합지원센터', period: '2021.04 ~ 2021.12' },
  { img: 'shin-12', who: 'shin', start: '2021-04', title: '직장 내 괴롭힘 판단 전문위원회 위원', org: '서울지방고용노동청 서울관악지청', period: '2021.04 ~ 2023.03' },
  { img: 'yoo-24',  who: 'yoo',  start: '2021-01', title: '전문상담위원', org: '국민권익위원회', period: '2021.01 ~ 2022.12' }
];
const CERT_WHO = { yoo: '유상건 대표노무사', shin: '신혜경 노무사' };

(function () {
  const stage = document.getElementById('certsStage');
  if (!stage) return;
  const capTitle = document.getElementById('certsCapTitle');
  const capMeta = document.getElementById('certsCapMeta');
  const dotsEl = document.getElementById('certsDots');
  const lb = document.getElementById('certLightbox');
  const lbImg = lb.querySelector('img');
  const lbCap = lb.querySelector('.lb-cap');
  const INTERVAL = 3000;

  document.querySelectorAll('[data-cert-count]').forEach(el => {
    const w = el.getAttribute('data-cert-count');
    el.textContent = w ? CERTS.filter(c => c.who === w).length : CERTS.length;
  });

  let list = [], cards = [], cur = 0, timer = null, paused = false;
  const sorted = CERTS.slice().sort((a, b) => b.start.localeCompare(a.start));

  function build(filter) {
    list = filter === 'all' ? sorted : sorted.filter(c => c.who === filter);
    stage.querySelectorAll('.cert-card').forEach(n => n.remove());
    cards = list.map((c, i) => {
      const d = document.createElement('div');
      d.className = 'cert-card';
      d.innerHTML = `<img src="images/certs/${c.img}-s.jpg" alt="${c.org} ${c.title} ${c.who === 'yoo' ? '유상건' : '신혜경'}" loading="lazy">`;
      d.addEventListener('click', () => { i === cur ? openLb(c) : go(i); });
      stage.appendChild(d);
      return d;
    });
    dotsEl.innerHTML = list.map(() => '<span></span>').join('');
    cur = 0; layout(); restart();
  }

  function layout() {
    const mobile = window.innerWidth <= 768;
    const gap = mobile ? 95 : 175, n = cards.length;
    cards.forEach((el, k) => {
      let o = ((k - cur) % n + n) % n;
      if (o > n / 2) o -= n;
      const a = Math.abs(o);
      const show = a <= (mobile ? 1 : 3);
      el.style.transform = `translateX(${o * gap}px) translateZ(${-a * 120}px) rotateY(${o * -28}deg) scale(${a ? 0.86 : 1.06})`;
      el.style.opacity = show ? (a ? Math.max(0.35, 1 - a * 0.22) : 1) : 0;
      el.style.filter = a ? 'brightness(0.7)' : 'none';
      el.style.zIndex = 20 - a;
      el.style.pointerEvents = show ? 'auto' : 'none';
      el.classList.toggle('is-center', a === 0);
    });
    const c = list[cur];
    if (c) {
      capTitle.textContent = c.title;
      capMeta.innerHTML = `<span class="cc-who">${CERT_WHO[c.who]}</span>${c.org} · ${c.period}`;
    }
    [...dotsEl.children].forEach((s, i) => s.classList.toggle('on', i === cur));
  }

  function go(i) { const n = cards.length; cur = ((i % n) + n) % n; layout(); restart(); }
  function restart() { clearInterval(timer); timer = setInterval(() => { if (!paused && !lb.classList.contains('open')) go(cur + 1); }, INTERVAL); }

  function openLb(c) {
    lbImg.src = `images/certs/${c.img}.jpg`;
    lbImg.alt = c.title;
    lbCap.innerHTML = `${c.title}<small>${CERT_WHO[c.who]} · ${c.org} · ${c.period}</small>`;
    lb.classList.add('open');
  }
  function closeLb() { lb.classList.remove('open'); lbImg.src = ''; }
  lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.lb-close')) closeLb(); });
  document.addEventListener('keydown', e => {
    if (lb.classList.contains('open')) { if (e.key === 'Escape') closeLb(); return; }
  });

  document.getElementById('certsPrev').addEventListener('click', () => go(cur - 1));
  document.getElementById('certsNext').addEventListener('click', () => go(cur + 1));
  stage.addEventListener('mouseenter', () => paused = true);
  stage.addEventListener('mouseleave', () => paused = false);

  let sx = null;
  stage.addEventListener('touchstart', e => { sx = e.touches[0].clientX; paused = true; }, { passive: true });
  stage.addEventListener('touchend', e => {
    if (sx !== null) { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1)); }
    sx = null; paused = false;
  });

  document.querySelectorAll('.certs-tab').forEach(t => t.addEventListener('click', () => {
    document.querySelectorAll('.certs-tab').forEach(x => x.classList.toggle('active', x === t));
    build(t.dataset.filter);
  }));
  window.addEventListener('resize', layout);
  build('all');
})();
