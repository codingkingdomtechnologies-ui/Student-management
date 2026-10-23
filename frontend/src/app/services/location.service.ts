import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../core/api.config';
import { LocationOption } from '../models/auth.models';

@Injectable({ providedIn: 'root' })
export class LocationService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${API_BASE_URL}/locations`;

  getCountries(): Observable<LocationOption[]> {
    return this.http.get<LocationOption[]>(`${this.baseUrl}/countries`);
  }

  getStates(countryId: number): Observable<LocationOption[]> {
    return this.http.get<LocationOption[]>(`${this.baseUrl}/states`, {
      params: new HttpParams().set('country_id', countryId)
    });
  }

  getCities(stateId: number): Observable<LocationOption[]> {
    return this.http.get<LocationOption[]>(`${this.baseUrl}/cities`, {
      params: new HttpParams().set('state_id', stateId)
    });
  }
}
