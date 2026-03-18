import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegionDetail } from './region-detail';

describe('RegionDetail', () => {
  let component: RegionDetail;
  let fixture: ComponentFixture<RegionDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegionDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(RegionDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
