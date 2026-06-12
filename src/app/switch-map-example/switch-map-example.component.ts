import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { switchMap } from 'rxjs/operators';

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
export class SwitchMapExampleComponent {
  response: string | undefined;

  constructor(private http: HttpClient) {}

  startRequests() {
    this.response = 'Loading...';

    this.http.get<Post>('https://jsonplaceholder.typicode.com/posts/1').pipe(
      switchMap(data => {
        const userId = data.userId;
        return this.http.get<User>(`https://jsonplaceholder.typicode.com/users/${userId}`);
      })
    ).subscribe(userData => {
      this.response = `User Name: ${userData.name}`;
    });
  }
}

