import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, startWith, catchError, of, shareReplay } from 'rxjs';

export interface User {
  id: number;
  name: string;
}

export interface UserState {
  user: User | null;
  status: 'pending' | 'success' | 'failure';
}

@Injectable({
  providedIn: 'root'
})
export class UserService {

  userState$: Observable<UserState>;

  constructor(private http: HttpClient) {

    this.userState$ = this.http
      .get<User>('https://jsonplaceholder.typicode.com/users/2')
      .pipe(

      map(user => {

    // simulate "user not found"
    if (user.id == 2) {
      return {
        user: null,
        status: 'pending' as const
      };
    }

    return {
      user,
      status: 'success' as const
    };
  }),

        startWith({
          user: null,
          status: 'pending' as const
        }),

        catchError(() =>
          of({
            user: null,
            status: 'failure' as const
          })
        ),

        // VERY IMPORTANT
        shareReplay({
          bufferSize: 1,
          refCount: false
    })
      );
  }
}