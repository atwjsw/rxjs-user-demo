import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrossBorderSummaryComponent } from './cross-border-summary.component';

describe('CrossBorderSummaryComponent', () => {
  let component: CrossBorderSummaryComponent;
  let fixture: ComponentFixture<CrossBorderSummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrossBorderSummaryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CrossBorderSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
