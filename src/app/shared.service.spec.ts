import { TestBed } from '@angular/core/testing';
import { SharedService } from './shared.service';

describe('SharedService', () => {
  let service: SharedService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SharedService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should have an initial empty string value', (done) => {
    service.getValue().subscribe(value => {
      expect(value).toBe('');
      done();
    });
  });

  it('should emit value when sendValue is called', (done) => {
    const testValue = 'Hello World';
    service.sendValue(testValue);
    service.getValue().subscribe(value => {
      expect(value).toBe(testValue);
      done();
    });
  });

  it('should emit the latest value to new subscribers', (done) => {
    service.sendValue('first');
    service.sendValue('second');
    service.getValue().subscribe(value => {
      expect(value).toBe('second');
      done();
    });
  });

  it('should update existing subscribers when a new value is sent', () => {
    const emittedValues: string[] = [];
    service.getValue().subscribe(value => {
      emittedValues.push(value);
    });

    service.sendValue('test1');
    service.sendValue('test2');

    expect(emittedValues).toEqual(['', 'test1', 'test2']);
  });
});
