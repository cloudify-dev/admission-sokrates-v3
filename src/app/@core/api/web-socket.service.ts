import { EMPTY, interval, Observable, Observer, Subject, timer } from 'rxjs';
import { ApplicationRef, Injectable } from '@angular/core';
import { SettingService } from './setting.service';
import { webSocket, WebSocketSubject } from 'rxjs/webSocket';
import { catchError, delayWhen, first, retryWhen, switchAll, tap } from 'rxjs/operators';
import { ConfigService } from '../utils/config.service';
import { AuthService } from './auth.service';
import { TokenService } from './../../@core/api/token.service';

@Injectable({
  providedIn: 'root',
})
export class WebSocketService {
  private ws: WebSocket;

  public errorSubject = new Subject<Event>();
  public openSubject = new Subject<Event>();
  public closeSubject = new Subject<CloseEvent>();

  private messageSubject = new Subject<MessageEvent>();

  onError: Observable<Event> = this.errorSubject;
  onClose: Observable<CloseEvent> = this.closeSubject;
  onMessage: Observable<MessageEvent> = this.messageSubject;
  onOpen: Observable<Event> = this.openSubject;

  constructor(
    private appRef: ApplicationRef,
    private configService: ConfigService,
    private authService: AuthService,
    private tokenService: TokenService,
  ) {
    // const appIsStable$ = this.appRef.isStable.pipe(first(isStable => isStable === true));
    //
    // appIsStable$.subscribe(async () => {
    //   setInterval(async () => {
    //     await this.connect();
    //   }, 5000);
    // });
  }

  public async connect(): Promise<void> {
    if (this.ws && this.readyState() !== WebSocket.CLOSED) {
      return Promise.resolve();
    }

    const token = await this.tokenService.getToken();

    const wsUrl = this.configService.getConfig('web_socket.url') + '?app=admission&token=' + token;

    this.ws = new WebSocket(wsUrl);
    this.ws.onerror = e => {
      this.configService.setUserStatus('offline');
      this.errorSubject.next(e);
    };
    this.ws.onclose = e => {
      this.configService.setUserStatus('offline');
      this.closeSubject.next(e);
    };
    this.ws.onmessage = e => {
      const data = JSON.parse(e.data);
      this.messageSubject.next(data);
    };
    this.ws.onopen = e => {
      if (this.configService.getCurrentStatus() !== 'online') {
        this.configService.setUserStatus('online');
      }
      this.openSubject.next(e);
    };

    setTimeout(() => {
      // Test manual status online
      this.configService.setUserStatus('online');
    }, 3000);

    return new Promise((resolve) => {
      this.ws.onopen = e => {
        this.openSubject.next(e);
        resolve();
      };
    });
  }

  public readyState(): number {
    return this.ws?.readyState || WebSocket.CLOSED;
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
