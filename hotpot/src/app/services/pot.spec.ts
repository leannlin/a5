import { TestBed } from '@angular/core/testing';
import { Pot } from './pot';

describe('Pot', () => {
  let service: Pot;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Pot);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
