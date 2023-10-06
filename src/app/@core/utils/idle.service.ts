export class IdleService {
  timeout;
  idleCallback;
  backToActiveCallback;
  autoStart;
  backToActiveOnXHR;
  idle;
  timer;

  events = ['scroll', 'mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];

  constructor(timeoutInSecond = 10,
              idleCallback = null,
              backToActiveCallback = null,
              autoStart = true,
              backToActiveOnXHR = false) {
    this.timeout = timeoutInSecond;
    this.idleCallback = idleCallback;
    this.backToActiveCallback = backToActiveCallback;
    this.autoStart = autoStart;
    this.backToActiveOnXHR = backToActiveOnXHR;
    this.idle = false;
    this.timer = null;
    this.init();
  }

  init() {
    if (this.backToActiveOnXHR) {
      this.events.push('load');
    }
    this.events.forEach(name => {
      window.addEventListener(name, this.backToActive, true);
    });
    if (this.autoStart) {
      this.backToActive();
    }
  }

  clear() {
    this.events.forEach(name => {
      window.removeEventListener(name, this.backToActive, true);
    });
  }

  goIdle = () => {
    this.idle = true;
    if (!!this.idleCallback) {
      this.idleCallback(this.timeout);
    }
  }

  backToActive = () => {
    if (this.idle) {
      this.backToActiveCallback();
    }
    this.idle = false;
    clearTimeout(this.timer);
    this.timer = setTimeout(this.goIdle, this.timeout * 1000);
  }
}
