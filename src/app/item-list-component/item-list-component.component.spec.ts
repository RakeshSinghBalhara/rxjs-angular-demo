import { ComponentFixture, TestBed, fakeAsync, tick, discardPeriodicTasks } from '@angular/core/testing';
import { ItemListComponent } from './item-list-component.component';
import { DataService } from '../data.service';
import { Item } from './Item';
import { of } from 'rxjs';

describe('ItemListComponent', () => {
  let component: ItemListComponent;
  let fixture: ComponentFixture<ItemListComponent>;
  let dataService: DataService;

  const mockItems: Item[] = [
    new Item(1, 'Item 1', 50),
    new Item(2, 'Item 2', 75),
    new Item(3, 'Item 3', 100),
    new Item(4, 'Item 4', 120),
    new Item(5, 'Item 5', 90),
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ItemListComponent],
      providers: [DataService],
    }).compileComponents();

    fixture = TestBed.createComponent(ItemListComponent);
    component = fixture.componentInstance;
    dataService = TestBed.inject(DataService);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load items on init', (done) => {
    fixture.detectChanges();
    component.items$.subscribe(items => {
      expect(items.length).toBe(5);
      done();
    });
  });

  describe('applyMap', () => {
    it('should transform item names to uppercase', (done) => {
      component.applyMap();
      component.items$.subscribe(items => {
        items.forEach(item => {
          expect(item.name).toBe(item.name.toUpperCase());
        });
        done();
      });
    });
  });

  describe('applyFilter', () => {
    it('should filter items with price > 50', (done) => {
      component.applyFilter();
      component.items$.subscribe(items => {
        items.forEach(item => {
          expect(item.price).toBeGreaterThan(50);
        });
        done();
      });
    });
  });

  describe('reset', () => {
    it('should reset items to original list', (done) => {
      component.applyFilter();
      component.reset();
      component.items$.subscribe(items => {
        expect(items.length).toBe(5);
        done();
      });
    });
  });

  describe('applyConcatMap', () => {
    it('should apply concatMap and return items by user ID', (done) => {
      const allItems: Item[] = [];
      component.applyConcatMap();
      component.items$.subscribe({
        next: items => allItems.push(...items),
        complete: () => {
          expect(allItems.length).toBeGreaterThan(0);
          done();
        }
      });
    });
  });

  describe('applyConcatMapTo', () => {
    it('should apply concatMapTo and return all items for each userId', (done) => {
      const allItems: Item[] = [];
      component.applyConcatMapTo();
      component.items$.subscribe({
        next: items => allItems.push(...items),
        complete: () => {
          expect(allItems.length).toBeGreaterThan(0);
          done();
        }
      });
    });
  });

  describe('applyMergeMap', () => {
    it('should apply mergeMap and return items', (done) => {
      const allItems: Item[] = [];
      component.applyMergeMap();
      component.items$.subscribe({
        next: items => allItems.push(...items),
        complete: () => {
          expect(allItems.length).toBeGreaterThan(0);
          done();
        }
      });
    });
  });

  describe('applyMergeMapTo', () => {
    it('should apply mergeMapTo and return all items', (done) => {
      const allItems: Item[] = [];
      component.applyMergeMapTo();
      component.items$.subscribe({
        next: items => allItems.push(...items),
        complete: () => {
          expect(allItems.length).toBeGreaterThan(0);
          done();
        }
      });
    });
  });

  describe('emitValue', () => {
    it('should push emitted values to emittedValues array', () => {
      component.emitValue();
      expect(component.emittedValues).toContain('Value emitted from button click');
      expect(component.emittedValues).toContain('Second string');
    });
  });

  describe('timerValue', () => {
    it('should clear emittedValues and start emitting timer values', fakeAsync(() => {
      component.timerValue();
      tick(0);
      expect(component.emittedValues).toContain('0');
      tick(2000);
      expect(component.emittedValues.length).toBe(3);
      component.ngOnDestroy();
      discardPeriodicTasks();
    }));
  });

  describe('ngOnDestroy', () => {
    it('should unsubscribe from timer subscription', fakeAsync(() => {
      component.timerValue();
      tick(1000);
      component.ngOnDestroy();
      discardPeriodicTasks();
      expect(component.timerSubscription?.closed).toBe(true);
    }));

    it('should handle no timer subscription gracefully', () => {
      expect(() => component.ngOnDestroy()).not.toThrow();
    });
  });

  describe('applyDefaultIfEmpty', () => {
    it('should set results with default value for empty observable', () => {
      component.applyDefaultIfEmpty();
      expect(component.results).toEqual({ defaultIfEmpty: 'Empty' });
    });
  });

  describe('applyEvery', () => {
    it('should return true when all values satisfy the predicate', () => {
      component.applyEvery();
      expect(component.results).toEqual({ every: true });
    });
  });

  describe('applySequenceEqual', () => {
    it('should return true for equal sequences', () => {
      component.applySequenceEqual();
      expect(component.results).toEqual({ sequenceEqual: true });
    });
  });
});
