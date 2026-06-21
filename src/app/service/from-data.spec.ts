import { TestBed } from '@angular/core/testing';

import { FromData } from './from-data';

describe('FromData', () => {
  let service: FromData;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FromData);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
