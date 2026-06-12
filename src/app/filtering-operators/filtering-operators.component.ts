import {Component, OnDestroy} from '@angular/core';

import {fromEvent, interval, Subscription, timer,} from 'rxjs';
import { debounceTime,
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
  ignoreElements } from 'rxjs/operators';

@Component({
  selector: 'app-filtering-operators',
  templateUrl: './filtering-operators.component.html',
  styleUrls: ['./filtering-operators.component.scss']
})
export class FilteringOperatorsComponent implements OnDestroy {
  result: any;
  errorMessage: string | null = null;
  private subscriptions: Subscription[] = [];

  applyDebounceTime() {
    const source = fromEvent(document, 'keyup');
    const sub = source.pipe(debounceTime(500)).subscribe({
      next: event => {
        this.result = `Debounced: ${(<KeyboardEvent>event).key}`;
      },
      error: err => {
        this.errorMessage = `debounceTime failed: ${err.message ?? err}`;
      }
    });
    this.subscriptions.push(sub);
  }

  applyDistinctUntilChanged() {
    const source = interval(1000);
    const sub = source.pipe(distinctUntilChanged()).subscribe({
      next: value => {
        this.result = `Distinct value: ${value}`;
      },
      error: err => {
        this.errorMessage = `distinctUntilChanged failed: ${err.message ?? err}`;
      }
    });
    this.subscriptions.push(sub);
  }

  applyFilter() {
    const source = interval(500);

    const sub = source.pipe(filter(value => value % 2 === 0)).subscribe({
      next: value => {
        this.result = `Even value: ${value}`;
      },
      error: err => {
        this.errorMessage = `filter failed: ${err.message ?? err}`;
      }
    });
    this.subscriptions.push(sub);
  }

  applyElementAt() {
    const source = interval(1000);

    const sub = source.pipe(elementAt(3)).subscribe({
      next: value => {
        this.result = `Value at index 3: ${value}`;
      },
      error: err => {
        this.errorMessage = `elementAt failed: ${err.message ?? err}`;
      }
    });
    this.subscriptions.push(sub);
  }

  applyFind() {
    const source = interval(1000);

    const sub = source.pipe(find(value => value > 5)).subscribe({
      next: value => {
        this.result = `First value greater than 5: ${value}`;
      },
      error: err => {
        this.errorMessage = `find failed: ${err.message ?? err}`;
      }
    });
    this.subscriptions.push(sub);
  }

  applyFirst() {
    const source = interval(1000);

    const sub = source.pipe(first()).subscribe({
      next: value => {
        this.result = `First value: ${value}`;
      },
      error: err => {
        this.errorMessage = `first failed: ${err.message ?? err}`;
      }
    });
    this.subscriptions.push(sub);
  }

  applyLast() {
    const source = interval(1000);

    const sub = source.pipe(last()).subscribe({
      next: value => {
        this.result = `Last value: ${value}`;
      },
      error: err => {
        this.errorMessage = `last failed: ${err.message ?? err}`;
      }
    });
    this.subscriptions.push(sub);
  }

  applySkip() {
    const source = interval(1000);

    const sub = source.pipe(skip(3)).subscribe({
      next: value => {
        this.result = `Skipped 3 values, current value: ${value}`;
      },
      error: err => {
        this.errorMessage = `skip failed: ${err.message ?? err}`;
      }
    });
    this.subscriptions.push(sub);
  }

  applySkipUntil() {
    const source = interval(1000);
    const notifier = timer(3000);

    const sub = source.pipe(skipUntil(notifier)).subscribe({
      next: value => {
        this.result = `Skipped until notifier fires, current value: ${value}`;
      },
      error: err => {
        this.errorMessage = `skipUntil failed: ${err.message ?? err}`;
      }
    });
    this.subscriptions.push(sub);
  }

  applySkipWhile() {
    const source = interval(1000);

    const sub = source.pipe(skipWhile(value => value < 5)).subscribe({
      next: value => {
        this.result = `Skipped while value < 5, current value: ${value}`;
      },
      error: err => {
        this.errorMessage = `skipWhile failed: ${err.message ?? err}`;
      }
    });
    this.subscriptions.push(sub);
  }

  applyTake() {
    const source = interval(1000);

    const sub = source.pipe(take(5)).subscribe({
      next: value => {
        this.result = `Taken 5 values, current value: ${value}`;
      },
      error: err => {
        this.errorMessage = `take failed: ${err.message ?? err}`;
      }
    });
    this.subscriptions.push(sub);
  }

  applyTakeUntil() {
    const source = interval(1000);
    const notifier = timer(3000);

    const sub = source.pipe(takeUntil(notifier)).subscribe({
      next: value => {
        this.result = `Taken until notifier fires, current value: ${value}`;
      },
      error: err => {
        this.errorMessage = `takeUntil failed: ${err.message ?? err}`;
      }
    });
    this.subscriptions.push(sub);
  }

  applyTakeWhile() {
    const source = interval(1000);

    const sub = source.pipe(takeWhile(value => value < 5)).subscribe({
      next: value => {
        this.result = `Taken while value < 5, current value: ${value}`;
      },
      error: err => {
        this.errorMessage = `takeWhile failed: ${err.message ?? err}`;
      }
    });
    this.subscriptions.push(sub);
  }

  applyThrottleTime() {
    const source = interval(500);

    const sub = source.pipe(throttleTime(1000)).subscribe({
      next: value => {
        this.result = `Throttled value: ${value}`;
      },
      error: err => {
        this.errorMessage = `throttleTime failed: ${err.message ?? err}`;
      }
    });
    this.subscriptions.push(sub);
  }

  applySample() {
    const source = interval(500);
    const notifier = timer(2000, 1000);

    const sub = source.pipe(sample(notifier)).subscribe({
      next: value => {
        this.result = `Sampled value: ${value}`;
      },
      error: err => {
        this.errorMessage = `sample failed: ${err.message ?? err}`;
      }
    });
    this.subscriptions.push(sub);
  }

  applyIgnoreElements() {
    const source = interval(1000);

    const sub = source.pipe(ignoreElements()).subscribe({
      error: err => {
        this.errorMessage = `ignoreElements failed: ${err.message ?? err}`;
      },
      complete: () => {
        this.result = `Source completed (ignored values)`;
      },
    });
    this.subscriptions.push(sub);
  }

  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
}
