document.addEventListener('DOMContentLoaded', () => {
  initializeTheme();
  addCopyProtection();
  addPerformanceOptimization();
});

function initializeTheme() {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  applyTheme(savedTheme);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
}

function addCopyProtection() {
  document.addEventListener('copy', (e) => {
    e.preventDefault();
    
    const selection = window.getSelection().toString();
    if (selection.length > 0) {
      const tempDiv = document.createElement('div');
      tempDiv.textContent = selection;
      tempDiv.style.cssText = `
        position: fixed;
        top: -9999px;
      `;
      document.body.appendChild(tempDiv);
      
      const range = document.createRange();
      range.selectNodeContents(tempDiv);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      
      try {
        document.execCommand('copy');
        showCopyProtectionMessage();
      } catch (err) {
        console.error('Copy error:', err);
      }
      
      document.body.removeChild(tempDiv);
    }
  });
}

function showCopyProtectionMessage() {
  waqfaTimer.messages = {
    3: '⚠️ هذا محتوى محمي',
    2: '🔒 يجب احترام الملكية الفكرية',
    1: '💡 شارك الرابط بدلاً منه',
  };
  
  waqfaTimer.onComplete = () => {
    interactionManager.showAlert(
      '🔒 المحتوى محمي بموجب قوانين الملكية الفكرية',
      'warning'
    );
  };
  waqfaTimer.start();
}

function addPerformanceOptimization() {
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          observer.unobserve(img);
        }
      });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      document.documentElement.style.opacity = '1';
    }
  });
}

function openLink(url) {
  waqfaTimer.onComplete = () => {
    window.open(url, '_blank');
  };
  waqfaTimer.start();
}

function shareContent(title, text) {
  if (navigator.share) {
    navigator.share({
      title: title,
      text: text,
      url: window.location.href
    }).catch(err => console.log('Share error:', err));
  } else {
    interactionManager.showAlert('⚠️ المشاركة غير مدعومة في هذا المتصفح', 'info');
  }
}

document.addEventListener('mousemove', (e) => {
  const mouseX = e.clientX;
  const mouseY = e.clientY;

  document.documentElement.style.setProperty('--mouse-x', mouseX + 'px');
  document.documentElement.style.setProperty('--mouse-y', mouseY + 'px');
});

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'h') {
    e.preventDefault();
    interactionManager.navigateTo('index.html');
  }

  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
  }
});

function improveAccessibility() {
  document.querySelectorAll('button').forEach(btn => {
    if (!btn.getAttribute('aria-label')) {
      btn.setAttribute('aria-label', btn.textContent.trim());
    }
  });

  document.querySelectorAll('img').forEach(img => {
    if (!img.getAttribute('alt')) {
      img.setAttribute('alt', 'صورة من وقفة | Waqfa');
    }
  });
}

improveAccessibility();

let sessionStartTime = Date.now();

window.addEventListener('beforeunload', () => {
  const sessionDuration = Date.now() - sessionStartTime;
  const currentSessions = JSON.parse(localStorage.getItem('sessions') || '[]');
  currentSessions.push({
    date: new Date().toISOString(),
    duration: sessionDuration
  });
  
  if (currentSessions.length > 30) {
    currentSessions.shift();
  }
  localStorage.setItem('sessions', JSON.stringify(currentSessions));
});

const motivationalMessages = [
  '🌟 كل نقرة تحتاج لتفكير',
  '💭 اجعل الحكمة رفيقك',
  '🎯 قيمك أغلى من إعجاباتهم',
  '✨ محتواك صورتك في العالم',
  '🛡️ حافظ على سمعتك الرقمية',
];

function showRandomMessage() {
  const randomIndex = Math.floor(Math.random() * motivationalMessages.length);
  console.log('%c' + motivationalMessages[randomIndex], 'color: #d4af37; font-size: 14px; font-weight: bold;');
}

setInterval(showRandomMessage, 30000);
showRandomMessage();