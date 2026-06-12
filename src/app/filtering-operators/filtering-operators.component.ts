import { Component } from '@angular/core';
import { fromEvent, Observable } from 'rxjs';
import {
  debounceTime,
  distinctUntilChanged,
  filter,
  elementAt,
  find,
  first,
  last,
  skip,
  skipUntil,
  skipWhile,
  take,
  takeUntil,
  takeWhile,
  throttleTime,
  sample,
  ignoreElements
} from 'rxjs/operators';
import { BaseOperatorDemoComponent, createIntervalSource, createTimerNotifier, createPeriodicTimer } from '../shared';

@Component({
  selector: 'app-filtering-operators',
  templateUrl: './filtering-operators.component.html',
  styleUrls: ['./filtering-operators.component.scss']
})
export class FilteringOperatorsComponent extends BaseOperatorDemoComponent {
  result: string | undefined;

  private displayFilterResult(label: string, source$: Observable<unknown>) {
    const subscription = source$.subscribe(value => {
      this.result = `${label}: ${value}`;
    });
    this.subscriptions.push(subscription);
  }

  applyDebounceTime() {
    const source = fromEvent(document, 'keyup');
    const subscription = source.pipe(debounceTime(500)).subscribe(event => {
      this.result = `Debounced: ${(<KeyboardEvent>event).key}`;
    });
    this.subscriptions.push(subscription);
  }

  applyDistinctUntilChanged() {
    this.displayFilterResult(
      'Distinct value',
      createIntervalSource().pipe(distinctUntilChanged())
    );
  }

  applyFilter() {
    this.displayFilterResult(
      'Even value',
      createIntervalSource(500).pipe(filter(value => value % 2 === 0))
    );
  }

  applyElementAt() {
    this.displayFilterResult(
      'Value at index 3',
      createIntervalSource().pipe(elementAt(3))
    );
  }

  applyFind() {
    const source$ = createIntervalSource().pipe(find(value => value > 5));
    const subscription = source$.subscribe(value => {
      this.result = `First value greater than 5: ${value}`;
    });
    this.subscriptions.push(subscription);
  }

  applyFirst() {
    this.displayFilterResult(
      'First value',
      createIntervalSource().pipe(first())
    );
  }

  applyLast() {
    this.displayFilterResult(
      'Last value',
      createIntervalSource().pipe(last())
    );
  }

  applySkip() {
    this.displayFilterResult(
      'Skipped 3 values, current value',
      createIntervalSource().pipe(skip(3))
    );
  }

  applySkipUntil() {
    this.displayFilterResult(
      'Skipped until notifier fires, current value',
      createIntervalSource().pipe(skipUntil(createTimerNotifier(3000)))
    );
  }

  applySkipWhile() {
    this.displayFilterResult(
      'Skipped while value < 5, current value',
      createIntervalSource().pipe(skipWhile(value => value < 5))
    );
  }

  applyTake() {
    this.displayFilterResult(
      'Taken 5 values, current value',
      createIntervalSource().pipe(take(5))
    );
  }

  applyTakeUntil() {
    this.displayFilterResult(
      'Taken until notifier fires, current value',
      createIntervalSource().pipe(takeUntil(createTimerNotifier(3000)))
    );
  }

  applyTakeWhile() {
    this.displayFilterResult(
      'Taken while value < 5, current value',
      createIntervalSource().pipe(takeWhile(value => value < 5))
    );
  }

  applyThrottleTime() {
    this.displayFilterResult(
      'Throttled value',
      createIntervalSource(500).pipe(throttleTime(1000))
    );
  }

  applySample() {
    const source = createIntervalSource(500);
    const notifier = createPeriodicTimer(2000, 1000);

    const subscription = source.pipe(sample(notifier)).subscribe(value => {
      this.result = `Sampled value: ${value}`;
    });
    this.subscriptions.push(subscription);
  }

  applyIgnoreElements() {
    const source = createIntervalSource();

    const subscription = source.pipe(ignoreElements()).subscribe({
      complete: () => {
        this.result = `Source completed (ignored values)`;
      },
    });
    this.subscriptions.push(subscription);
  }
}
