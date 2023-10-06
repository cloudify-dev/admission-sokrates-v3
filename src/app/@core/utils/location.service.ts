import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';

@Injectable()
export class LocationService {

  hereMapsGeocodeAPI = 'https://revgeocode.search.hereapi.com/v1/revgeocode';
  hereMapsAPIKey = 'ZKI3YOtKO2JonwJgbbpXl66Dh7V7zW4AcmR7BsHHcRU';

  constructor(
    private http: HttpClient,
  ) {}

  public getPosition(): Promise<any> {
    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resp => {
        const lat = resp.coords.latitude;
        const lng = resp.coords.longitude;
        const latlng = `${lat},${lng}`;
        const $params = {
          at: latlng,
          lang: 'en-US',
          apiKey: this.hereMapsAPIKey,
        };

        this.http.get<any>(this.hereMapsGeocodeAPI, {
          params: $params,
        }).subscribe((location => {
          resolve(location.items[0]);
        }), error => {
          resolve(error);
        });
      },
      err => {
        reject(err);
      });
    });
  }

}
