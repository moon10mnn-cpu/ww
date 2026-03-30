class InteractionManager {
  constructor() {
    this.enabledInteractions = true;
    this.init();
  }

  init() {
    this.attachInteractiveElementsListeners();
    this.attachNavbarListeners();
  }

  attachInteractiveElementsListeners() {
    document.querySelectorAll('img.interactive-element').forEach(img => {
      img.addEventListener('click', (e) => {
        e.stopPropagation();
        this.handleImageClick(img);
      });
      img.style.cursor = 'pointer';
    });

    document.querySelectorAll('button.interactive-element').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.handleButtonClick(btn);
      });
    });

    document.querySelectorAll('.video-play-button').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.handleVideoClick(btn);
      });
    });
  }

  attachNavbarListeners() {
    document.querySelectorAll('nav a').forEach(link => {
      if (link.href && !link.href.includes('javascript')) {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          this.navigateTo(link.href);
        });
      }
    });
  }

  handleImageClick(img) {
    if (!this.enabledInteractions) return;
    
    const message = img.dataset.message || '✨ تحميل المحتوى...';
    waqfaTimer.onComplete = () => {
      const alt = img.alt || 'محتوى';
      this.showAlert(`تم تحميل: ${alt}`, 'success');
    };
    waqfaTimer.start();
  }

  handleButtonClick(btn) {
    if (!this.enabledInteractions) return;
    if (btn.disabled) return;

    const action = btn.dataset.action || 'action';
    
    if (action === 'try-now') {
      this.handleTryNow();
    } else if (action === 'navigate') {
      const url = btn.dataset.url;
      if (url) this.navigateTo(url);
    } else {
      waqfaTimer.onComplete = () => {
        this.handleGeneralAction(btn);
      };
      waqfaTimer.start();
    }
  }

  handleVideoClick(btn) {
    const video = btn.parentElement.querySelector('video');
    if (!video) return;

    waqfaTimer.onComplete = () => {
      btn.style.display = 'none';
      video.play();
      
      video.addEventListener('ended', () => {
        btn.style.display = 'flex';
      }, { once: true });
    };
    waqfaTimer.start();
  }

  handleTryNow() {
    waqfaTimer.messages = {
      3: '❓ هل أنت مستعد؟',
      2: '🎯 ركز على الرسالة...',
      1: '💡 الحكمة تأتي من الهدوء',
    };
    
    waqfaTimer.onComplete = () => {
      this.showConfirmation(
        'هل أنت متأكد من نشر هذا المحتوى؟',
        () => {
          this.showAlert('✅ تم النشر بنجاح وبعد تفكير عميق!', 'success');
        },
        () => {
          this.showAlert('✏️ عاد المحتوى للتعديل - قرار حكيم!', 'info');
        }
      );
    };
    waqfaTimer.start();
  }

  handleGeneralAction(btn) {
    const action = btn.dataset.action || btn.textContent;
    this.showAlert(`تم تنفيذ: ${action}`, 'success');
  }

  navigateTo(url) {
    waqfaTimer.onComplete = () => {
      window.location.href = url;
    };
    waqfaTimer.start();
  }

  showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    const container = document.querySelector('.container') || document.body;
    container.insertBefore(alertDiv, container.firstChild);
    
    setTimeout(() => {
      alertDiv.style.opacity = '0';
      setTimeout(() => alertDiv.remove(), 300);
    }, 3000);
  }

  showConfirmation(message, onYes, onNo) {
    const overlay = document.getElementById('timerOverlay');
    if (overlay) overlay.classList.remove('active');

    let dialog = document.getElementById('confirmationDialog');
    if (!dialog) {
      dialog = document.createElement('div');
      dialog.id = 'confirmationDialog';
      dialog.className = 'confirmation-dialog';
      document.body.appendChild(dialog);
    }

    dialog.innerHTML = `
      <div class="dialog-title">${message}</div>
      <div class="dialog-buttons">
        <button class="btn-success" id="confirmYes">نعم ✓</button>
        <button class="btn-danger" id="confirmNo">لا ✗</button>
      </div>
    `;

    dialog.classList.add('active');

    document.getElementById('confirmYes').addEventListener('click', () => {
      dialog.classList.remove('active');
      onYes();
    });

    document.getElementById('confirmNo').addEventListener('click', () => {
      dialog.classList.remove('active');
      onNo();
    });
  }
}

const interactionManager = new InteractionManager();

document.addEventListener('DOMContentLoaded', () => {
  interactionManager.init();
});