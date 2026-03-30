class WaqfaTimer {
  constructor(duration = 3) {
    this.duration = duration;
    this.remaining = duration;
    this.isRunning = false;
    this.currentMessage = '';
    this.messages = {
      3: '[?سؤال] هل هذا صحيح؟',
      2: '[تحذير] هل قد يؤذي أحدًاً؟',
      1: '[تفكير] هل يعكس قيمك؟',
    };
    this.motivationalMessages = [
      '[وقفة] الوقفة الصغيرة... تمنع أثراً كبيراً',
      '[تفكير] ثلاث ثوان تفكير... تحميك وتحمي غيرك',
      '[قوة] تحكم في ردتك قبل ندمك',
      '[هدف] فكر قبل أن تنشر',
      '[براقة] محتواك يعكس شخصيتك',
    ];
    this.onComplete = null;
    this.onTick = null;
  }

  get currentMessageText() {
    return this.messages[this.remaining] || this.motivationalMessages[
      Math.floor(Math.random() * this.motivationalMessages.length)
    ];
  }

  start(callback = null) {
    if (this.isRunning) return;
    
    this.isRunning = true;
    this.remaining = this.duration;
    this.onComplete = callback;
    
    this.displayTimer();
    this.updateDisplay();
    
    this.interval = setInterval(() => {
      this.remaining--;
      this.updateDisplay();
      
      if (this.onTick) {
        this.onTick(this.remaining);
      }
      
      if (this.remaining <= 0) {
        this.complete();
      }
    }, 1000);
  }

  displayTimer() {
    const overlay = document.getElementById('timerOverlay') || this.createOverlay();
    overlay.classList.add('active');
  }

  updateDisplay() {
    const display = document.getElementById('timerDisplay');
    const message = document.getElementById('timerMessage');
    
    if (display) {
      display.textContent = this.remaining;
      display.style.animation = 'none';
      setTimeout(() => {
        display.style.animation = 'pulse 1s ease-in-out infinite';
      }, 10);
    }
    
    if (message) {
      message.textContent = this.currentMessageText;
    }
  }

  complete() {
    clearInterval(this.interval);
    this.isRunning = false;
    
    setTimeout(() => {
      const overlay = document.getElementById('timerOverlay');
      if (overlay) {
        overlay.classList.remove('active');
      }
      
      if (this.onComplete) {
        this.onComplete();
      }
    }, 500);
  }

  createOverlay() {
    const overlay = document.createElement('div');
    overlay.id = 'timerOverlay';
    overlay.className = 'timer-overlay';
    overlay.innerHTML = `
      <div class="timer-container">
        <div style="color: var(--accent); font-size: 2rem; margin-bottom: 1rem;"><i class="fas fa-hourglass-end"></i></div>
        <div class="timer-message" id="timerMessage"></div>
        <div class="timer-display" id="timerDisplay">3</div>
        <div class="timer-subtext">الرجاء الانتظار...</div>
      </div>
    `;
    document.body.appendChild(overlay);
    return overlay;
  }

  reset() {
    clearInterval(this.interval);
    this.isRunning = false;
    this.remaining = this.duration;
  }
}

const waqfaTimer = new WaqfaTimer(3);