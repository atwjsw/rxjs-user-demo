import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import {
  City,
  CrossBorderState,
  EligibilityUiStatus
} from './cross-border.model';

import { CrossBorderService } from './cross-border.service';
import { CrossBorderSummaryComponent } from './cross-border-summary/cross-border-summary.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    CrossBorderSummaryComponent
    ],
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {

  cities: City[] = [
    { name: 'Toronto', country: 'Canada' },
    { name: 'Vancouver', country: 'Canada' },
    { name: 'Montreal', country: 'Canada' },
    { name: 'New York', country: 'US' },
    { name: 'Chicago', country: 'US' },
    { name: 'Seattle', country: 'US' }
  ];

  sourceCityControl = new FormControl<City | null>(null);
  destCityControl = new FormControl<City | null>(null);

  isCrossBorderRoute: boolean | null = null;

  crossBorderState: CrossBorderState = {
    crossBorderEligibility: null,
    status: 'pending'
  };

  eligibilityUiStatus: EligibilityUiStatus = 'pending';

  constructor(private crossBorderService: CrossBorderService) {}

  ngOnInit(): void {

    // 1. Load authenticated user's eligibility when page loads
    this.crossBorderService.crossBorderState$
      .subscribe(state => {
        this.crossBorderState = state;
        this.determineEligibilityUiStatus(state);
      });

    // 2. Check route only when dropdown values change
    this.sourceCityControl.valueChanges.subscribe(() => {
      this.checkRoute();
    });

    this.destCityControl.valueChanges.subscribe(() => {
      this.checkRoute();
    });
  }

  checkRoute(): void {
    const source = this.sourceCityControl.value;
    const dest = this.destCityControl.value;

    if (source === null || dest === null) {
      this.isCrossBorderRoute = null;
      return;
    }

    this.isCrossBorderRoute = source.country !== dest.country;
  }

  determineEligibilityUiStatus(state: CrossBorderState): void {

    if (state.status === 'pending') {
      this.eligibilityUiStatus = 'pending';
      return;
    }

    if (state.status === 'transport-error') {
      this.eligibilityUiStatus = 'transport-error';
      return;
    }

    if (state.crossBorderEligibility === null) {
      this.eligibilityUiStatus = 'record-not-found';
      return;
    }

    this.eligibilityUiStatus = state.crossBorderEligibility.hasAuthority
      ? 'eligible'
      : 'not-eligible';
  }


}