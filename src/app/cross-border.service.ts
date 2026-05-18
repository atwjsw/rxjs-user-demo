import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, delay, map, shareReplay, startWith } from 'rxjs/operators';

import {
  CrossBorderEligibility,
  CrossBorderState
} from './cross-border.model';

@Injectable({
  providedIn: 'root'
})
export class CrossBorderService {

  // Change this value to test different cases:
  // 'eligible'
  // 'not-eligible'
  // 'record-not-found'
  // 'transport-error'
  private mockMode:
    | 'eligible'
    | 'not-eligible'
    | 'record-not-found'
    | 'transport-error' = 'transport-error';

  crossBorderState$: Observable<CrossBorderState> = this.getCrossBorderEligibility()
    .pipe(
      map(eligibility => ({
        crossBorderEligibility: eligibility,
        status: 'success' as const
      })),

      startWith({
        crossBorderEligibility: null,
        status: 'pending' as const
      }),

      catchError(() =>
        of({
          crossBorderEligibility: null,
          status: 'transport-error' as const
        })
      ),

      shareReplay({
        bufferSize: 1,
        refCount: false
      })
    );

  private getCrossBorderEligibility(): Observable<CrossBorderEligibility | null> {

    console.log('Fetching cross-border eligibility from API...');

    if (this.mockMode === 'transport-error') {
      throw new Error('API transport error');
    }

    if (this.mockMode === 'record-not-found') {
      return of(null).pipe(delay(1000));
    }

    if (this.mockMode === 'not-eligible') {
      return of({
        userCode: 'USER001',
        hasAuthority: false
      }).pipe(delay(1000));
    }

    return of({
      userCode: 'USER001',
      hasAuthority: true
    }).pipe(delay(1000));
  }
}