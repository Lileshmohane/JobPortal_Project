import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class FreelancerService {
  baseUrl = "http://localhost:8001/freelancer";
  freelancerId: number;
  
  constructor(private http: HttpClient) { }

  private handleError(error: HttpErrorResponse) {
    console.error('An error occurred:', error);
    return throwError(() => error);
  }

  //POST Method
  public addFreelancer(freelancer: Freelancer): Observable<any> {
    console.log("Add Freelancer Method", freelancer);
    const headers = new HttpHeaders().set('Content-Type', 'application/json; charset=utf-8');
    return this.http.post(`${this.baseUrl}/add`, freelancer, { headers, responseType:'text' as 'json' })
      .pipe(
        tap(response => console.log('Add freelancer response:', response)),
        catchError(this.handleError)
      );
  }

  //GET Method
  public getById(id: number): Observable<any> {
    console.log("Get Freelancer by Id", id);
    const headers = new HttpHeaders().set('Content-Type', 'application/json; charset=utf-8');
    return this.http.get(`${this.baseUrl}/get/id/${id}`, { headers, responseType: 'json' })
      .pipe(
        tap(response => console.log('Get freelancer by ID response:', response)),
        catchError(this.handleError)
      );
  }

  //GET Method
  public getByUserName(userName: string): Observable<any> {
    console.log("Get Freelancer by Name", userName);
    const headers = new HttpHeaders().set('Content-Type', 'application/json; charset=utf-8');
    return this.http.get(`${this.baseUrl}/get/name/${userName}`, { headers, responseType: 'json' })
      .pipe(
        tap(response => console.log('Get freelancer by username response:', response)),
        catchError(this.handleError)
      );
  }

  //PUT Method
  public updateFreelancer(id: number, freelancer: Freelancer): Observable<any> {
    console.log("Update Freelancer Details", { id, freelancer });
    const headers = new HttpHeaders().set('Content-Type', 'application/json; charset=utf-8');
    return this.http.put(`${this.baseUrl}/update/${id}`, freelancer, { headers, responseType: 'json' })
      .pipe(
        tap(response => console.log('Update freelancer response:', response)),
        catchError(this.handleError)
      );
  }

  //GET Method
  public listAll(): Observable<any> {
    console.log("List Freelancers");
    const headers = new HttpHeaders().set('Content-Type', 'application/json; charset=utf-8');
    return this.http.get(`${this.baseUrl}/listAll`, { headers, responseType: 'json' })
      .pipe(
        tap(response => console.log('List all freelancers response:', response)),
        catchError(this.handleError)
      );
  }

  public getFreelancerId() {
    return this.freelancerId;
  }

  public setFreelancerId(freelancerId: number) {
    this.freelancerId = freelancerId;
  }
}

export class Freelancer {
  userName: string;
  firstName: string;
  lastName: string;
  password: string;
}
