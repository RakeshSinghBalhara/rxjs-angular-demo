import {Component, OnDestroy, OnInit} from '@angular/core';
import {
  concatMap,
  concatMapTo,
  defaultIfEmpty,
  every,
  from,
  interval,
  mergeMap,
  mergeMapTo,
  Observable,
  of,
  sequenceEqual,
  Subscription,
  timer
} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import {DataService} from "../data.service";
import {Item} from "./Item";

@Component({
  selector: 'app-item-list',
  templateUrl: 'item-list-component.component.html',
})
export class ItemListComponent implements OnInit, OnDestroy {
  items$!: Observable<Item[]>;
  emittedValues: string[] = [];
  timerSubscription: Subscription | undefined;
  results: any = null;
  errorMessage: string | null = null;
  private subscriptions: Subscription[] = [];

  constructor(public dataService: DataService) {}

  ngOnInit(): void {
    this.items$ = this.dataService.getItems();
  }

  applyMap() {
    this.items$ = this.dataService.getItems().pipe(
      map(items => items.map(item => ({ ...item, name: item.name.toUpperCase() }))),
      catchError(err => {
        this.errorMessage = `Map operator failed: ${err.message ?? err}`;
        return of([]);
      })
    );
  }

  applyFilter() {
    this.items$ = this.dataService.getItems().pipe(
      map(items => items.filter(item => item.price > 50)),
      catchError(err => {
        this.errorMessage = `Filter operator failed: ${err.message ?? err}`;
        return of([]);
      })
    );
  }

  reset() {
    this.errorMessage = null;
    this.items$ = this.dataService.getItems();
  }

  applyPluck() {
    // pluck is deprecated — use map instead
  }

  applyConcatMap() {
    this.items$ = this.dataService.getUserIds().pipe(
      concatMap(userId => this.dataService.getItemsByUserId(userId)),
      catchError(err => {
        this.errorMessage = `ConcatMap failed: ${err.message ?? err}`;
        return of([]);
      })
    );
  }

  applyConcatMapTo() {
    this.items$ = this.dataService.getUserIds().pipe(
      concatMapTo(this.dataService.getItems()),
      catchError(err => {
        this.errorMessage = `ConcatMapTo failed: ${err.message ?? err}`;
        return of([]);
      })
    );
  }

  applyMergeMap() {
    this.items$ = this.dataService.getUserIds().pipe(
      mergeMap(userId => this.dataService.getItemsByUserId(userId)),
      catchError(err => {
        this.errorMessage = `MergeMap failed: ${err.message ?? err}`;
        return of([]);
      })
    );
  }

  applyMergeMapTo() {
    this.items$ = this.dataService.getUserIds().pipe(
      mergeMapTo(this.dataService.getItems()),
      catchError(err => {
        this.errorMessage = `MergeMapTo failed: ${err.message ?? err}`;
        return of([]);
      })
    );
  }

  emitValue() {
    const emittedValue$ = of('Value emitted from button click', 'Second string');
    const sub1 = emittedValue$.subscribe({
      next: value => this.emittedValues.push(value),
      error: err => console.error('emitValue$ error:', err)
    });
    this.subscriptions.push(sub1);

    const array = [1, 2, 3, 4, 5];
    const arrayObservable = from(array);
    const sub2 = arrayObservable.subscribe({
      next: value => console.log('Received:', value),
      error: err => console.error('Array observable error:', err),
      complete: () => console.log('Completed')
    });
    this.subscriptions.push(sub2);

    const intervalObservable = interval(1000);
    const sub3 = intervalObservable.subscribe({
      next: value => console.log('Received:', value),
      error: err => console.error('Interval observable error:', err),
      complete: () => console.log('Completed')
    });
    this.subscriptions.push(sub3);

    setTimeout(() => {
      sub3.unsubscribe();
    }, 5000);
  }

  timerValue() {
    this.emittedValues = [];
    const intervalObservable = timer(0, 1000);
    this.timerSubscription = intervalObservable.subscribe({
      next: value => this.emittedValues.push(value + ''),
      error: err => console.error('Timer error:', err),
      complete: () => console.log('Timer Completed')
    });
  }

  ngOnDestroy() {
    this.timerSubscription?.unsubscribe();
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  applyDefaultIfEmpty() {
    const emptyObservable = of();
    const sub = emptyObservable.pipe(defaultIfEmpty('Empty')).subscribe({
      next: result => {
        this.results = { defaultIfEmpty: result };
      },
      error: err => {
        this.errorMessage = `defaultIfEmpty failed: ${err.message ?? err}`;
      }
    });
    this.subscriptions.push(sub);
  }

  applyEvery() {
    const numbersObservable = of(2, 4, 6, 8);
    const sub = numbersObservable.pipe(every(number => number % 2 === 0)).subscribe({
      next: result => {
        this.results = { every: result };
      },
      error: err => {
        this.errorMessage = `every failed: ${err.message ?? err}`;
      }
    });
    this.subscriptions.push(sub);
  }

  applySequenceEqual() {
    const firstObservable = of(1, 2, 3);
    const secondObservable = of(1, 2, 3);

    const sub = firstObservable
      .pipe(sequenceEqual(secondObservable))
      .subscribe({
        next: result => {
          this.results = { sequenceEqual: result };
        },
        error: err => {
          this.errorMessage = `sequenceEqual failed: ${err.message ?? err}`;
        }
      });
    this.subscriptions.push(sub);
  }
}
