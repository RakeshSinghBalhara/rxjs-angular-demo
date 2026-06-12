import { ComponentFixture, TestBed, fakeAsync, tick, discardPeriodicTasks } from '@angular/core/testing';
import { CombinationOperatorsComponent } from './combination-operators.component';

describe('CombinationOperatorsComponent', () => {
  let component: CombinationOperatorsComponent;
  let fixture: ComponentFixture<CombinationOperatorsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CombinationOperatorsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CombinationOperatorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('applyCombineLatest', () => {
    it('should set results with the last combined values', () => {
      component.applyCombineLatest();
      expect(component.results).toBeTruthy();
      expect(component.results.combineLatest).toEqual(['D', 3]);
    });
  });

  describe('applyConcat', () => {
    it('should set results with the last concatenated value', () => {
      component.applyConcat();
      expect(component.results).toBeTruthy();
      expect(component.results.concat).toBe(6);
    });
  });

  describe('applyMerge', () => {
    it('should set results with the last merged value', () => {
      component.applyMerge();
      expect(component.results).toBeTruthy();
      expect(component.results.merge).toBeDefined();
    });
  });

  describe('applyRace', () => {
    it('should set results with the winner of the race', fakeAsync(() => {
      component.applyRace();
      tick(1000);
      expect(component.results).toBeTruthy();
      expect(component.results.race).toBe('B');
    }));
  });

  describe('applyStartWith', () => {
    it('should set results with the last emitted value (startWith 0)', () => {
      component.applyStartWith();
      expect(component.results).toBeTruthy();
      expect(component.results.startWith).toBe(3);
    });
  });

  describe('applyWithLatestFrom', () => {
    it('should eventually emit combined values from two intervals', fakeAsync(() => {
      component.applyWithLatestFrom();
      tick(4000);
      expect(component.results).toBeTruthy();
      expect(component.results.withLatestFrom).toBeDefined();
      discardPeriodicTasks();
    }));
  });

  describe('applyZip', () => {
    it('should set results with the last zipped value', () => {
      component.applyZip();
      expect(component.results).toBeTruthy();
      expect(component.results.zip).toEqual(['C', 3]);
    });
  });
});
