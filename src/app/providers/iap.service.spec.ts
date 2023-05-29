import { TestBed } from '@angular/core/testing';

import { IapService } from './iap.service';

describe('IapService', () => {
  let service: IapService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IapService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
