import { TestBed } from '@angular/core/testing';
import { DataService } from './data.service';
import { Item } from './item-list-component/Item';

describe('DataService', () => {
  let service: DataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getItems', () => {
    it('should return an observable of items', (done) => {
      service.getItems().subscribe(items => {
        expect(items.length).toBe(5);
        expect(items[0]).toBeInstanceOf(Item);
        expect(items[0].id).toBe(1);
        expect(items[0].name).toBe('Item 1');
        expect(items[0].price).toBe(50);
        done();
      });
    });

    it('should return items with correct properties', (done) => {
      service.getItems().subscribe(items => {
        items.forEach(item => {
          expect(item.id).toBeDefined();
          expect(item.name).toBeDefined();
          expect(item.price).toBeDefined();
        });
        done();
      });
    });
  });

  describe('getItemsByUserId', () => {
    it('should return items matching the given userId', (done) => {
      service.getItemsByUserId(1).subscribe(items => {
        expect(items.length).toBe(1);
        expect(items[0].id).toBe(1);
        done();
      });
    });

    it('should return empty array for non-existent userId', (done) => {
      service.getItemsByUserId(999).subscribe(items => {
        expect(items.length).toBe(0);
        done();
      });
    });
  });

  describe('getUserIds', () => {
    it('should emit all user IDs', (done) => {
      const emittedIds: number[] = [];
      service.getUserIds().subscribe({
        next: id => emittedIds.push(id),
        complete: () => {
          expect(emittedIds).toEqual([1, 2, 3, 45]);
          done();
        }
      });
    });

    it('should complete after emitting all IDs', (done) => {
      service.getUserIds().subscribe({
        complete: () => {
          done();
        }
      });
    });
  });
});
