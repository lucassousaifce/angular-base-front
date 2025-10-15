import {HttpClient, HttpErrorResponse, HttpHeaders, HttpParams} from '@angular/common/http';
import {inject, Injectable} from '@angular/core';
import {environment} from '../../../environments/environment';
import {catchError, Observable, throwError} from 'rxjs';
import {FormGroup} from '@angular/forms';

@Injectable({providedIn: 'root'})
export class HttpService {
  private http:HttpClient = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  /**
   * GET request
   * @param endpoint Caminho relativo à base URL (ex: 'users')
   * @param params Query params opcionais
   */
  get<T>(endpoint: string, params?: Record<string, any>): Observable<T> {
    const options = { params: this.buildParams(params) };
    return this.http.get<T>(`${this.baseUrl}/${endpoint}`, options);
  }

  /**
   * POST request
   * @param endpoint Caminho relativo à base URL
   * @param body Corpo da requisição
   * @param headers
   */
  post<T>(endpoint: string, body: any): Observable<T> {
    return this.http.post<T>(`${this.baseUrl}/${endpoint}`, body, this.jsonHeaders());
  }

  /**
   * POST Form request
   * @param endpoint Caminho relativo à base URL
   * @param body Corpo da requisição
   * @param headers
   */
  postForm<T>(endpoint: string, body: any): Observable<T> {
    const bodyEncoded = new URLSearchParams();
    for (const key in body) {
      if (body.hasOwnProperty(key) && body[key] !== undefined && body[key] !== null) {
        bodyEncoded.set(key, body[key]);
      }
    }
    return this.http.post<T>(`${this.baseUrl}/${endpoint}`, bodyEncoded.toString(), this.formHeaders());
  }

  /**
   * GET Refresh
   * @param endpoint Caminho relativo à base URL
   * @param body Corpo da requisição
   * @param headers
   */
  getRefresh<T>(endpoint: string): Observable<T> {
    return this.http.get<T>(`${this.baseUrl}/${endpoint}`, this.jsonHeaders());
  }

  /**
   * PUT request
   */
  put<T>(endpoint: string, body: any): Observable<T> {
    return this.http.put<T>(`${this.baseUrl}/${endpoint}`, body, this.jsonHeaders());
  }

  /**
   * DELETE request
   */
  delete<T>(endpoint: string, params?: Record<string, any>): Observable<T> {
    const options = { ...this.jsonHeaders(), params: this.buildParams(params) };
    return this.http.delete<T>(`${this.baseUrl}/${endpoint}`, options);
  }

  /** Headers padrão (JSON + Token opcional) */
  private jsonHeaders(): { headers: HttpHeaders } {
    let headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return { headers };
  }

  /** Headers personalizados para requisições FORM */
  private formHeaders(): { headers: HttpHeaders } {
    let headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
    headers = headers.set('accept', 'application/json');
    return { headers };
  }

  /** Monta parâmetros de query dinamicamente */
  private buildParams(params?: Record<string, any>): HttpParams {
    let httpParams = new HttpParams();
    if (params) {
      Object.keys(params).forEach(key => {
        const value = params[key];
        if (value !== null && value !== undefined) {
          httpParams = httpParams.set(key, value);
        }
      });
    }
    return httpParams;
  }
}
