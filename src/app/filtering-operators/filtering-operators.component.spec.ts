import { ComponentFixture, TestBed, fakeAsync, tick, discardPeriodicTasks } from '@angular/core/testing';
import { FilteringOperatorsComponent } from './filtering-operators.component';

describe('FilteringOperatorsComponent', () => {
  let component: FilteringOperatorsComponent;
  let fixture: ComponentFixture<FilteringOperatorsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FilteringOperatorsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FilteringOperatorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('applyFilter', () => {
    it('should emit even values from interval', fakeAsync(() => {
      component.applyFilter();
      tick(1000);
      expect(component.result).toBe('Even value: 0');
      tick(1000);
      expect(component.result).toBe('Even value: 2');
      discardPeriodicTasks();
    }));
  });

  describe('applyElementAt', () => {
    it('should emit the value at index 3', fakeAsync(() => {
      component.applyElementAt();
      tick(4000);
      expect(component.result).toBe('Value at index 3: 3');
    }));
  });

  describe('applyFind', () => {
    it('should find first value greater than 5', fakeAsync(() => {
      component.applyFind();
      tick(7000);
      expect(component.result).toBe('First value greater than 5: 6');
    }));
  });

  describe('applyFirst', () => {
    it('should emit the first value', fakeAsync(() => {
      component.applyFirst();
      tick(1000);
      expect(component.result).toBe('First value: 0');
    }));
  });

  describe('applySkip', () => {
    it('should skip first 3 values', fakeAsync(() => {
      component.applySkip();
      tick(4000);
      expect(component.result).toBe('Skipped 3 values, current value: 3');
      discardPeriodicTasks();
    }));
  });

  describe('applySkipUntil', () => {
    it('should skip values until notifier fires', fakeAsync(() => {
      component.applySkipUntil();
      tick(4000);
      expect(component.result).toContain('Skipped until notifier fires');
      discardPeriodicTasks();
    }));
  });

  describe('applySkipWhile', () => {
    it('should skip values while value < 5', fakeAsync(() => {
      component.applySkipWhile();
      tick(6000);
      expect(component.result).toBe('Skipped while value < 5, current value: 5');
      discardPeriodicTasks();
    }));
  });

  describe('applyTake', () => {
    it('should take 5 values then complete', fakeAsync(() => {
      component.applyTake();
      tick(5000);
      expect(component.result).toBe('Taken 5 values, current value: 4');
    }));
  });

  describe('applyTakeUntil', () => {
    it('should take values until notifier fires', fakeAsync(() => {
      component.applyTakeUntil();
      tick(3000);
      expect(component.result).toContain('Taken until notifier fires');
    }));
  });

  describe('applyTakeWhile', () => {
    it('should take values while value < 5', fakeAsync(() => {
      component.applyTakeWhile();
      tick(6000);
      expect(component.result).toBe('Taken while value < 5, current value: 4');
      discardPeriodicTasks();
    }));
  });

  describe('applyThrottleTime', () => {
    it('should throttle emitted values', fakeAsync(() => {
      component.applyThrottleTime();
      tick(2000);
      expect(component.result).toContain('Throttled value:');
      discardPeriodicTasks();
    }));
  });

  describe('applySample', () => {
    it('should sample values from source when notifier fires', fakeAsync(() => {
      component.applySample();
      tick(3000);
      expect(component.result).toContain('Sampled value:');
      discardPeriodicTasks();
    }));
  });

  describe('applyDistinctUntilChanged', () => {
    it('should emit distinct values', fakeAsync(() => {
      component.applyDistinctUntilChanged();
      tick(2000);
      expect(component.result).toContain('Distinct value:');
      discardPeriodicTasks();
    }));
  });
});
