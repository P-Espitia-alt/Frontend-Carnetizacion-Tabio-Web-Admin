import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Carnets } from './carnets';

describe('Carnets', () => {
  let component: Carnets;
  let fixture: ComponentFixture<Carnets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Carnets],
    }).compileComponents();

    fixture = TestBed.createComponent(Carnets);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
