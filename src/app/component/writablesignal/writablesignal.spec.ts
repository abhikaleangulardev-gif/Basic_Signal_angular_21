import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Writablesignal } from './writablesignal';

describe('Writablesignal', () => {
  let component: Writablesignal;
  let fixture: ComponentFixture<Writablesignal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Writablesignal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Writablesignal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
