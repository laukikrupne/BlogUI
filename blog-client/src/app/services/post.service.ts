import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { CreatePostRequest } from '../models/create-post-request';

@Injectable({ providedIn: 'root' })
export class PostService {
  constructor(private http: HttpClient) {}

  getPosts(pageNumber: number = 1, pageSize: number = 10): Observable<any> {
    const params = new HttpParams()
      .set('pageNumber', pageNumber.toString())
      .set('pageSize', pageSize.toString());
    return this.http.get<any>(`${environment.apiUrl}/api/Posts`, { params });
  }

  createPost(payload: CreatePostRequest) {
    return this.http.post(`${environment.apiUrl}/api/Posts`, payload);
  }
}