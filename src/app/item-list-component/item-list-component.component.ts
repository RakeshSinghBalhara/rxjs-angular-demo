import { Component, OnDestroy, OnInit } from '@angular/core';
import {
  concatMap,
  concatMapTo,
  defaultIfEmpty,
  every,
  from,
  mergeMap,
  mergeMapTo,
  Observable,
  of,
  sequenceEqual,
} from 'rxjs';
import { map } from 'rxjs/operators';
import { DataService } from '../data.service';
import { Item } from './Item';
import { BaseOperatorDemoComponent, createIntervalSource, createPeriodicTimer } from '../shared';

@Component({
  selector: 'app-item-list',
  templateUrl: 'item-list-component.component.html',
})
export class ItemListComponent extends BaseOperatorDemoComponent implements OnInit {
  items$!: Observable<Item[]>;
  emittedValues: string[] = [];

  constructor(public dataService: DataService) {
    super();
  }

  ngOnInit(): void {
    this.items$ = this.dataService.getItems();
  }

  applyMap() {
    this.items$ = this.dataService.getItems().pipe(
      map(items => items.map(item => ({ ...item, name: item.name.toUpperCase() })))
    );
  }

  applyFilter() {
    this.items$ = this.dataService.getItems().pipe(
      map(items => items.filter(item => item.price > 50))
    );
  }

  reset() {
    this.items$ = this.dataService.getItems();
  }

  applyPluck() {
    // pluck is deprecated in RxJS 7+
  }

  applyConcatMap() {
    this.items$ = this.dataService.getUserIds().pipe(
      concatMap(userId => this.dataService.getItemsByUserId(userId))
    );
  }

  applyConcatMapTo() {
    this.items$ = this.dataService.getUserIds().pipe(
      concatMapTo(this.dataService.getItems())
    );
  }

  applyMergeMap() {
    this.items$ = this.dataService.getUserIds().pipe(
      mergeMap(userId => this.dataService.getItemsByUserId(userId))
    );
  }

  applyMergeMapTo() {
    this.items$ = this.dataService.getUserIds().pipe(
      mergeMapTo(this.dataService.getItems())
    );
  }

  emitValue() {
    const emittedValue$ = of('Value emitted from button click', 'Second string');
    const sub1 = emittedValue$.subscribe(value => this.emittedValues.push(value));
    this.subscriptions.push(sub1);

    const array = [1, 2, 3, 4, 5];
    const arrayObservable = from(array);
    const sub2 = arrayObservable.subscribe(
      value => console.log('Received:', value),
      error => console.error('Error:', error),
      () => console.log('Completed')
    );
    this.subscriptions.push(sub2);

    const intervalObservable = createIntervalSource();
    const sub3 = intervalObservable.subscribe(
      value => console.log('Received:', value),
      error => console.error('Error:', error),
      () => console.log('Completed')
    );
    this.subscriptions.push(sub3);

    setTimeout(() => {
      sub3.unsubscribe();
    }, 5000);
  }

  timerValue() {
    this.emittedValues = [];
    const intervalObservable = createPeriodicTimer(0, 1000);
    const subscription = intervalObservable.subscribe(
      value => this.emittedValues.push(value + ''),
      error => console.error('Error:', error),
      () => console.log('Timer Completed')
    );
    this.subscriptions.push(subscription);
  }

  applyDefaultIfEmpty() {
    const emptyObservable = of();
    this.displayResult('defaultIfEmpty', emptyObservable.pipe(defaultIfEmpty('Empty')));
  }

  applyEvery() {
    const numbersObservable = of(2, 4, 6, 8);
    this.displayResult('every', numbersObservable.pipe(every(number => number % 2 === 0)));
  }

  applySequenceEqual() {
    const firstObservable = of(1, 2, 3);
    const secondObservable = of(1, 2, 3);

    this.displayResult('sequenceEqual', firstObservable.pipe(sequenceEqual(secondObservable)));
  }

  override ngOnDestroy(): void {
    super.ngOnDestroy();
  }
}
