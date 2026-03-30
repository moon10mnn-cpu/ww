class NotificationSystem {
  constructor() {
    this.createNotificationContainer();
  }

  createNotificationContainer() {
    const container = document.createElement('div');
    container.id = 'notification-container';
    container.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 10000;
      max-width: 400px;
      pointer-events: none;
    `;
    document.body.appendChild(container);
  }

  show(message, type = 'info', duration = 3000) {
    const container = document.getElementById('notification-container');
    const notification = document.createElement('div');
    
    const bgColor = {
      'success': 'rgba(34, 197, 94, 0.95)',
      'error': 'rgba(239, 68, 68, 0.95)',
      'warning': 'rgba(217, 119, 6, 0.95)',
      'info': 'rgba(4, 120, 87, 0.95)'
    }[type] || 'rgba(4, 120, 87, 0.95)';

    const icon = {
      'success': '✓',
      'error': '✕',
      'warning': '⚠',
      'info': 'ⓘ'
    }[type] || 'ⓘ';

    notification.style.cssText = `
      background: ${bgColor};
      color: white;
      padding: 15px 20px;
      border-radius: 10px;
      margin-bottom: 10px;
      animation: slideIn 0.3s ease-out;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
      pointer-events: auto;
      direction: rtl;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      font-size: 14px;
      line-height: 1.5;
    `;

    notification.innerHTML = `<strong>${icon} ${message}</strong>`;
    
    container.appendChild(notification);

    if (duration > 0) {
      setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
      }, duration);
    }

    return notification;
  }

  success(message, duration = 3000) {
    return this.show(message, 'success', duration);
  }

  error(message, duration = 4000) {
    return this.show(message, 'error', duration);
  }

  warning(message, duration = 3500) {
    return this.show(message, 'warning', duration);
  }

  info(message, duration = 3000) {
    return this.show(message, 'info', duration);
  }
}

const notifySystem = new NotificationSystem();

const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('[data-action="try-now"]').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      notifySystem.info('🎬 جاري تشغيل المحاكاة...');
      setTimeout(() => {
        notifySystem.success('✓ هلا وأهلاً في الوقفة!');
      }, 500);
    });
  });

  document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function() {
      const pageName = this.textContent;
      notifySystem.info(`📄 جاري الانتقال إلى ${pageName}...`);
    });
  });

  if (document.getElementById('copyBtn')) {
    document.getElementById('copyBtn').addEventListener('click', function() {
      notifySystem.success('📋 تم نسخ المحتوى بنجاح!');
      setTimeout(() => {
        notifySystem.warning('⚠️ تذكر: تحقق قبل أن تشارك!');
      }, 1000);
    });
  }

  if (document.getElementById('shareBtn')) {
    document.getElementById('shareBtn').addEventListener('click', function() {
      notifySystem.info('🔄 جاري معالجة المشاركة...');
      setTimeout(() => {
        notifySystem.success('✓ شكراً لمشاركتك الوعي!');
      }, 800);
    });
  }

  if (document.getElementById('downloadBtn')) {
    document.getElementById('downloadBtn').addEventListener('click', function() {
      notifySystem.warning('⏸️ خذ ثانية... هل أنت متأكد؟');
      setTimeout(() => {
        notifySystem.info('✓ تحميل آمن مع الوقفة');
      }, 1500);
    });
  }

  if (document.getElementById('reportBtn')) {
    document.getElementById('reportBtn').addEventListener('click', function() {
      notifySystem.info('📢 شكراً على مساعدتك في تحسين المجتمع!');
    });
  }

  if (document.getElementById('commentBtn')) {
    document.getElementById('commentBtn').addEventListener('click', function() {
      notifySystem.info('💬 تذكر الأسئلة الثلاث قبل التعليق');
      setTimeout(() => {
        notifySystem.info('✓ تعليقك سيكون مؤثراً وحكيماً');
      }, 1000);
    });
  }

  if (document.getElementById('reactBtn')) {
    document.getElementById('reactBtn').addEventListener('click', function() {
      notifySystem.success('👍 رد فعل إيجابي!');
    });
  }

  if (document.getElementById('publishBtn')) {
    document.getElementById('publishBtn').addEventListener('click', function() {
      notifySystem.info('⏳ جاري بدء عداد الوقفة...');
    });
  }

  document.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('focus', function() {
      if (this.value === '') {
        notifySystem.info('من فضلك, خذ وقتك في التفكير:');
      }
    });
  });

  window.addEventListener('beforeunload', function(e) {
  });

  let lastScrollTime = 0;
  window.addEventListener('scroll', function() {
    const now = Date.now();
    if (now - lastScrollTime > 15000) { 
      const messages = [
        '🌟 استمتع باستكشاف المزيد',
        '💡 جميع الأفكار هنا قيمة',
        '✓ أنت تتخذ قرارات حكيمة',
        '🚀 تغييرك يبدأ هنا'
      ];
      const randomMsg = messages[Math.floor(Math.random() * messages.length)];
      lastScrollTime = now;
    }
  });
});

window.showSuccess = (msg) => notifySystem.success(msg);
window.showError = (msg) => notifySystem.error(msg);
window.showWarning = (msg) => notifySystem.warning(msg);
window.showInfo = (msg) => notifySystem.info(msg);