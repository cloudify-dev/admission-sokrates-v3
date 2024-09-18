import { EMPTY, interval, Observable, Observer, Subject, timer } from 'rxjs';
import { ApplicationRef, Injectable } from '@angular/core';
import { SettingService } from './setting.service';
import { webSocket, WebSocketSubject } from 'rxjs/webSocket';
import { catchError, delayWhen, first, retryWhen, switchAll, tap } from 'rxjs/operators';
import { ConfigService } from '../utils/config.service';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {
  private ws: WebSocket;

  private errorSubject = new Subject<Event>();
  private closeSubject = new Subject<CloseEvent>();
  private messageSubject = new Subject<MessageEvent>();
  private openSubject = new Subject<Event>();

  onError: Observable<Event> = this.errorSubject;
  onClose: Observable<CloseEvent> = this.closeSubject;
  onMessage: Observable<MessageEvent> = this.messageSubject;
  onOpen: Observable<Event> = this.openSubject;

  constructor(
    private appRef: ApplicationRef,
    private configService: ConfigService,
    private authService: AuthService,
  ) {
    // const appIsStable$ = this.appRef.isStable.pipe(first(isStable => isStable === true));
    //
    // appIsStable$.subscribe(async () => {
    //   setInterval(async () => {
    //     await this.connect();
    //   }, 5000);
    // });
  }

  public async connect() {
    if (this.ws && this.readyState() !== WebSocket.CLOSED) {
      return;
    }

    // console.log('[WebSocket] starting');
    // console.log('this.readyState()', this.readyState());

    // console.log('web socket url', this.configService.getConfig('web_socket.url'));
    // console.log('this.authService.getToken()', await this.authService.getToken().toPromise());

    const wsUrl = this.configService.getConfig('web_socket.url') + '?app=admission';

    this.ws = new WebSocket(wsUrl);
    this.ws.onerror = e => {
      console.log('[WebSocket] disconnected');
      this.errorSubject.next(e);
    };
    this.ws.onclose = e => {
      this.closeSubject.next(e);
    };
    this.ws.onmessage = e => {
      console.log('e', e);
      const data = JSON.parse(e.data);
      this.messageSubject.next(data);
    };
    this.ws.onopen = e => {
      console.log('[WebSocket] connected');
      this.openSubject.next(e);
    };
  }

  readyState() {
    if (!this.ws) {
      return WebSocket.CLOSED;
    }
    return this.ws.readyState;
  }

  send(msg: any) {
    if (!this.ws) {
      return;
    }

    // if (this.ws && this.readyState() ===  this.ws.readyState) {
    if (this.ws && this.ws.readyState === 1) {
      // Selalu pastikan websocket kirim pesan ketika status connected
      this.ws.send(JSON.stringify(msg));
    }

    return this.ws.readyState;
  }

  close() {
    if (!this.ws) {
      return;
    }
    this.ws.close();
  }
}
