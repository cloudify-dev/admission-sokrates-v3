import {Injectable} from '@angular/core';
import {Observable, of} from 'rxjs';
import {ApiModel} from '../data/api';

@Injectable({
  providedIn: 'root',
})
export class ReligionService {

  constructor() {}

  getReligions(): Observable<ApiModel<any[]>> {
    return of({
        status: true,
        data: [
            {
                religion_id: 10,
                religion_name: 'ISLAM',
            },
            {
                religion_id: 11,
                religion_name: 'HINDUISM',
            },
            {
                religion_id: 12,
                religion_name: 'BUDDHISM',
            },
            {
                religion_id: 13,
                religion_name: 'CHRISTIANITY',
            },
            {
                religion_id: 14,
                religion_name: 'KONGHUCU',
            },
            {
                religion_id: 15,
                religion_name: 'CATHOLICISM',
            },
            {
                religion_id: 16,
                religion_name: 'TRUST IN GOD',
            },
        ],
        meta: null,
        message: 'success',
    });
  }
}
