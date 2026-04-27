import { TestBed } from '@angular/core/testing';

import { DatabaseCitas } from './database-citas';

describe('DatabaseCitas', () => {
  let service: DatabaseCitas;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DatabaseCitas);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
