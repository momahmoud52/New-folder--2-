'use strict';

/* ═══════════════════════════════════════════════════════════════════════
   ✏️  EDIT HERE — change content without touching index.html
   ═══════════════════════════════════════════════════════════════════════ */

/** Password that unlocks the secret letter */
const TREASURE_PASSWORD = '2-2-2025';

const memories = [
  {
    date: 'البداية',
    title: 'أول لقاء على المسرح',
    body: 'من بين كل الأماكن والوجوه، كان المسرح أول مكان جمعنا. هناك بدأت الحكاية دون أن نعرف أن تلك اللحظة الصغيرة ستصبح أجمل ذكرى في القلب.',
  },
  {
    date: 'عترة',
    title: 'جلسة لا تُنسى',
    body: 'في عترة لم يكن المكان هو الأجمل، بل وجودك بجانبي. كل حديث وكل نظرة هناك تحولت إلى ذكرى أعود إليها كلما اشتقت إليك.',
  },
  {
    date: 'البرجر',
    title: 'تفاصيل بسيطة.. وسعادة كبيرة',
    body: 'قد تكون مجرد وجبة عادية للآخرين، لكنها معي ومعك كانت لحظة مليئة بالضحك والراحة، وكأن الوقت توقف ليمنحنا بعضًا من السعادة.',
  },
  {
    date: 'برازيلو',
    title: 'قهوة بطعم الذكرى',
    body: 'في برازيلو كان لكل دقيقة معنى مختلف، وكل كلمة بيننا كانت تترك أثرًا جميلًا يجعلني أبتسم كلما تذكرت ذلك اليوم.',
  },
  {
    date: 'يوم الألعاب',
    title: 'ضحكات لا تنتهي',
    body: 'ذلك اليوم لم يكن مجرد ألعاب، بل كان مجموعة من اللحظات العفوية التي جعلتني أرى أجمل نسخة من ابتسامتك وأحفظها في قلبي.',
  },
  {
    date: 'ذكرى مميزة',
    title: 'مكان لا أتذكر اسمه.. لكن أتذكر شعوري',
    body: 'قد أنسى اسم المكان، لكنني لن أنسى شعور السعادة الذي عشته معك هناك. بعض الذكريات لا تحتاج إلى أسماء، يكفي أنها كانت معك.',
  },
];

/** Love-note cards in the letters section */
const loveNotes = [
  'يا بسنت، في اسمك هدوء يشبه البحر حين يلمع تحت القمر.',
  'كل مرة أراكِ فيها أشعر أن قلبي يعرف الطريق قبل أن أعرفه أنا.',
  'أنتِ الرسالة التي لا أريد أن أصل إلى نهايتها.',
  'لو كان للحب لون، لاخترع الأزرق درجة جديدة لأجلك.',
];

/** Secret letter revealed when the correct password is entered */
const secretLetter = `
  <span>إلى بسنت</span>
  <p>
    أنتِ الكنز الذي لم أبحث عنه في الخرائط، بل وجدته في الطمأنينة التي تسكن صوتك.
    أحبك لأن وجودك يجعل الأشياء العادية أجمل، ولأن قلبي حين يذكر اسمك يبتسم قبل وجهي.
  </p>
`;

/* ═══════════════════════════════════════════════════════════════════════
   Floating ambient hearts (hero background)
   ═══════════════════════════════════════════════════════════════════════ */

function initAmbientHearts() {
  const container = document.querySelector('.ambient-hearts');
  if (!container) return;

  for (let i = 0; i < 16; i++) {
    const span = document.createElement('span');
    span.style.setProperty('--i', String(i));
    container.appendChild(span);
  }
}

/* ═══════════════════════════════════════════════════════════════════════
   Timeline — memory cards
   ═══════════════════════════════════════════════════════════════════════ */

function initTimeline() {
  const container = document.getElementById('timeline-list');
  if (!container) return;

  memories.forEach(function (memory, index) {
    const article = document.createElement('article');
    article.className = 'memory-card';
    article.innerHTML =
      '<div class="memory-index">' + String(index + 1).padStart(2, '0') + '</div>' +
      '<div>' +
        '<time>' + escapeHTML(memory.date) + '</time>' +
        '<h3>' + escapeHTML(memory.title) + '</h3>' +
        '<p>' + escapeHTML(memory.body) + '</p>' +
      '</div>';
    container.appendChild(article);
  });
}

/* ═══════════════════════════════════════════════════════════════════════
   Letters grid — love-note cards
   ═══════════════════════════════════════════════════════════════════════ */

function initLetters() {
  const grid = document.getElementById('letters-grid');
  if (!grid) return;

  loveNotes.forEach(function (note) {
    const article = document.createElement('article');
    article.className = 'note-card';
    article.innerHTML = '<p>' + escapeHTML(note) + '</p>';
    grid.appendChild(article);
  });
}

/* ═══════════════════════════════════════════════════════════════════════
   Heart constellation canvas
   ═══════════════════════════════════════════════════════════════════════ */

function initHeartCanvas() {
  const canvas = /** @type {HTMLCanvasElement} */ (document.getElementById('heart-canvas'));
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  /* Build the 260 particles that form the heart silhouette */
  const particles = Array.from({ length: 260 }, function (_, i) {
    const angle = (i / 260) * Math.PI * 2;
    const x = 16 * Math.pow(Math.sin(angle), 3);
    const y =
      13 * Math.cos(angle) -
      5 * Math.cos(2 * angle) -
      2 * Math.cos(3 * angle) -
      Math.cos(4 * angle);
    return {
      baseX: x / 18,
      baseY: -y / 18,
      phase: Math.random() * Math.PI * 2,
      speed: 0.006 + Math.random() * 0.009,
      size: 1.4 + Math.random() * 2.9,
    };
  });

  let frame = 0;
  let raf = 0;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.floor(rect.width * ratio);
    canvas.height = Math.floor(rect.height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function render() {
    frame += 1;

    const rect = canvas.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const centerX = width / 2;
    const centerY = height / 2 + 4;
    const scale = Math.min(width, height) * 0.37;

    ctx.clearRect(0, 0, width, height);

    /* Soft background glow */
    const glow = ctx.createRadialGradient(centerX, centerY, 8, centerX, centerY, scale * 1.15);
    glow.addColorStop(0, 'rgba(143, 210, 255, 0.24)');
    glow.addColorStop(0.5, 'rgba(39, 122, 236, 0.12)');
    glow.addColorStop(1, 'rgba(39, 122, 236, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(centerX, centerY, scale * 1.2, 0, Math.PI * 2);
    ctx.fill();

    /* Particles */
    particles.forEach(function (p, i) {
      const pulse = Math.sin(frame * p.speed + p.phase);
      const orbit = Math.sin(frame * 0.01 + i) * 4;
      const x = centerX + p.baseX * scale + orbit;
      const y = centerY + p.baseY * scale + pulse * 5;

      ctx.beginPath();
      ctx.fillStyle = i % 5 === 0 ? 'rgba(255, 224, 236, 0.95)' : 'rgba(168, 220, 255, 0.9)';
      ctx.shadowColor = 'rgba(108, 189, 255, 0.85)';
      ctx.shadowBlur = 12;
      ctx.arc(x, y, p.size + pulse * 0.35, 0, Math.PI * 2);
      ctx.fill();
    });

    /* Centre name label */
    ctx.shadowBlur = 0;
    ctx.font = '700 25px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
    ctx.fillText('بسنت', centerX, centerY + 7);

    raf = requestAnimationFrame(render);
  }

  resize();
  render();
  window.addEventListener('resize', resize);

  /* Expose cleanup in case it's ever needed */
  canvas._cleanup = function () {
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', resize);
  };
}

/* ═══════════════════════════════════════════════════════════════════════
   Treasure box — password unlock
   ═══════════════════════════════════════════════════════════════════════ */

function initTreasureBox() {
  const shell   = document.getElementById('treasure-shell');
  const form    = document.getElementById('unlock-form');
  const input   = /** @type {HTMLInputElement} */ (document.getElementById('treasure-password'));
  const errorEl = document.getElementById('form-error');
  const letter  = document.getElementById('secret-letter');

  if (!shell || !form || !input || !errorEl || !letter) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (input.value.trim().toLowerCase() === TREASURE_PASSWORD.toLowerCase()) {
      shell.classList.add('is-open');
      errorEl.hidden = true;
      letter.innerHTML = secretLetter;
    } else {
      shell.classList.remove('is-open');
      errorEl.textContent = 'كلمة السر ليست صحيحة بعد. جرّب كلمة تعرفها بسنت فقط.';
      errorEl.hidden = false;
      letter.innerHTML = '<p>الرسالة تنتظر المفتاح الصحيح.</p>';
    }
  });
}

/* ═══════════════════════════════════════════════════════════════════════
   Helper — prevent XSS when inserting user-editable strings into the DOM
   ═══════════════════════════════════════════════════════════════════════ */

function escapeHTML(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ═══════════════════════════════════════════════════════════════════════
   Bootstrap — run everything once the DOM is ready
   ═══════════════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', function () {
  initAmbientHearts();
  initTimeline();
  initLetters();
  initHeartCanvas();
  initTreasureBox();
});
