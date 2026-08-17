import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable, forkJoin, of } from 'rxjs';
import { catchError, map, timeout, switchMap } from 'rxjs/operators';

import { environment } from '../../../environments/environment';
import { ApplicationPayload, ContactPayload, FormResponse, WpCampusLife, WpFaq, WpGraduation, WpJournal, WpPage, WpProgram, WpResearchActivity, WpSchool, WpShortCourse, WpTeamMember, WpNews } from '../models/wp-models';

const FALLBACK_ERR: FormResponse = { success: false, message: 'Could not reach the server. Please try again.' };

@Injectable({ providedIn: 'root' })
export class WpApiService {
  private api = environment.wpApiUrl;
  private lukenyaApi = environment.wpApiUrl.replace('/wp/v2', '/lukenya/v1');

  constructor(private http: HttpClient) {}

  getPage(slug: string): Observable<WpPage[]> {
    return this.http.get<WpPage[]>(`${this.api}/pages?slug=${slug}`).pipe(timeout(10_000), catchError(() => of([])));
  }

  getSchools(): Observable<WpSchool[]> {
    return this.http.get<WpSchool[]>(`${this.api}/school`).pipe(timeout(10_000), catchError(() => of([])));
  }

  getSchool(slug: string): Observable<WpSchool[]> {
    return this.http.get<WpSchool[]>(`${this.api}/school?slug=${slug}`).pipe(timeout(10_000), catchError(() => of([])));
  }

  getPrograms(): Observable<WpProgram[]> {
    return this.http.get<WpProgram[]>(`${this.api}/programs?per_page=100`, { observe: 'response' }).pipe(
      timeout(10_000),
      switchMap(response => {
        const totalPages = Number(response.headers.get('X-WP-TotalPages') || 1);
        const programs = response.body || [];
        if (totalPages <= 1) return of(programs);
        const remaining: Observable<WpProgram[]>[] = [];
        for (let page = 2; page <= totalPages; page++) {
          remaining.push(this.http.get<WpProgram[]>(`${this.api}/programs?per_page=100&page=${page}`));
        }
        return forkJoin(remaining).pipe(map(pages => pages.reduce((acc, p) => acc.concat(p), programs)));
      }),
      catchError(() => of([])),
    );
  }

  getTeamMembers(role?: string): Observable<WpTeamMember[]> {
    return this.http.get<WpTeamMember[]>(`${this.api}/team_member?per_page=100`).pipe(timeout(10_000), catchError(() => of([])));
  }

  getFaqs(): Observable<WpFaq[]> {
    return this.http.get<WpFaq[]>(`${this.api}/faq`).pipe(timeout(10_000), catchError(() => of([])));
  }

  getCampusLife(category?: string): Observable<WpCampusLife[]> {
    const filter = category ? `?acf_category=${category}` : '';
    return this.http.get<WpCampusLife[]>(`${this.api}/campus_life${filter}`).pipe(timeout(10_000), catchError(() => of([])));
  }

  getGraduations(): Observable<WpGraduation[]> {
    return this.http.get<WpGraduation[]>(`${this.api}/graduation?per_page=100&orderby=menu_order&order=asc`).pipe(timeout(10_000), catchError(() => of([])));
  }

  getShortCourses(): Observable<WpShortCourse[]> {
    return this.http.get<WpShortCourse[]>(`${this.api}/short_course`).pipe(timeout(10_000), catchError(() => of([])));
  }

  getNews(perPage = 10): Observable<WpNews[]> {
    return this.http.get<WpNews[]>(`${this.api}/news?per_page=${perPage}&_embed`).pipe(timeout(10_000), catchError(() => of([])));
  }

  getResearchActivities(): Observable<WpResearchActivity[]> {
    return this.http.get<WpResearchActivity[]>(`${this.api}/research_activity?per_page=100&orderby=menu_order&order=asc`).pipe(timeout(10_000), catchError(() => of([])));
  }

  getJournals(): Observable<WpJournal[]> {
    return this.http.get<WpJournal[]>(`${this.api}/journal?per_page=100`).pipe(timeout(10_000), catchError(() => of([])));
  }

  submitContact(data: ContactPayload): Observable<FormResponse> {
    return this.http.post<FormResponse>(`${this.lukenyaApi}/contact`, data).pipe(timeout(10_000), catchError(() => of(FALLBACK_ERR)));
  }

  submitApplication(data: ApplicationPayload): Observable<FormResponse> {
    return this.http.post<FormResponse>(`${this.lukenyaApi}/application`, data).pipe(timeout(10_000), catchError(() => of(FALLBACK_ERR)));
  }
}
