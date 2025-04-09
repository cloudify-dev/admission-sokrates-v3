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
    try {
      if (this.ws && this.readyState() !== WebSocket.CLOSED) {
        return Promise.resolve();
      }

      const token = await this.tokenService.getToken();
      const wsUrl = this.configService.getConfig('web_socket.url') + '?app=admission&token=' + token;

      // Handle invalid URL scenario
      if (!wsUrl.startsWith('ws://') && !wsUrl.startsWith('wss://')) {
        console.error('Invalid WebSocket URL');
        return Promise.reject('Invalid WebSocket URL');
      }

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

      return new Promise((resolve, reject) => {
        const timeout = setTimeout(() => {
          reject('Connection timeout');
          this.close();
        }, 5000); // Timeout after 5 seconds

        this.ws.onopen = e => {
          clearTimeout(timeout);
          this.openSubject.next(e);
          resolve();
        };

        this.ws.onerror = e => {
          clearTimeout(timeout);
          reject(e);
        };
      });
    } catch (error) {
      console.error('WebSocket connection error:', error);
      this.configService.setUserStatus('offline');
      return Promise.reject(error);
    }
  }

  public readyState(): number {
    return this.ws?.readyState || WebSocket.CLOSED;
  }

  send(msg: any) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      console.warn('WebSocket not ready, message not sent');
      return;
    }

    try {
      this.ws.send(JSON.stringify(msg));
    } catch (error) {
      console.error('Error sending WebSocket message:', error);
    }
  }

  close() {
    if (!this.ws) {
      return;
    }
    this.ws.close();
  }
}
