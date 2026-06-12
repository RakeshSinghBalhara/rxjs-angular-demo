import { Component, OnDestroy } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { switchMap, catchError } from 'rxjs/operators';
import { EMPTY, Subscription } from 'rxjs';

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
}

@Component({
  selector: 'app-switch-map-example',
  templateUrl: './switch-map-example.component.html',
  styleUrls: ['./switch-map-example.component.scss']
})
export class SwitchMapExampleComponent implements OnDestroy {
  response: string | undefined;
  private requestSubscription: Subscription | undefined;

  constructor(private http: HttpClient) {}

  startRequests() {
    this.response = 'Loading...';
    this.requestSubscription?.unsubscribe();

    this.requestSubscription = this.http.get<Post>('https://jsonplaceholder.typicode.com/posts/1').pipe(
      switchMap(data => {
        return this.http.get<User>(`https://jsonplaceholder.typicode.com/users/${data.userId}`);
      }),
      catchError((error: HttpErrorResponse) => {
        this.response = `Request failed: ${error.message}`;
        return EMPTY;
      })
    ).subscribe({
      next: (userData) => {
        this.response = `User Name: ${userData.name}`;
      },
      error: (err) => {
        this.response = `Unexpected error: ${err.message ?? err}`;
      }
    });
  }

  ngOnDestroy() {
    this.requestSubscription?.unsubscribe();
  }
}
