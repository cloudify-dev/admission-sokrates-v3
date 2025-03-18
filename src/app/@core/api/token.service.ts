import { Injectable } from '@angular/core';
import { LocalStorageService } from '../utils/local-storage.service';

@Injectable({
    providedIn: 'root',
})
export class TokenService {
    private readonly tokenKey = 'auth.token';

    constructor(private localStorageService: LocalStorageService) {}

    async getToken(): Promise<string> {
        const token = await this.localStorageService.getItem<string>(this.tokenKey)
        .toPromise()
        .catch(() => '');
        return token || '';
    }
}
