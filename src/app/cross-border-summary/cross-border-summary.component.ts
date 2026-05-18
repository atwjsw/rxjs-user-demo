import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';

import { CrossBorderState } from '../cross-border.model';
import { CrossBorderService } from '../cross-border.service';

@Component({
  selector: 'app-cross-border-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cross-border-summary.component.html'
})
export class CrossBorderSummaryComponent implements OnInit {

  crossBorderState: CrossBorderState = {
    crossBorderEligibility: null,
    status: 'pending'
  };

  constructor(private crossBorderService: CrossBorderService) {}

  ngOnInit(): void {
    this.crossBorderService.crossBorderState$
      .subscribe(state => {
        this.crossBorderState = state;
      });
  }
}
