import { Component, OnDestroy } from '@angular/core';
import {combineLatest, concat, delay, interval, merge, of, race, startWith, Subscription, withLatestFrom, zip} from 'rxjs';

@Component({
  selector: 'app-combination-operators',
  templateUrl: './combination-operators.component.html',
  styleUrls: ['./combination-operators.component.scss']
})
export class CombinationOperatorsComponent implements OnDestroy {
  results: any = null;
  errorMessage: string | null = null;
  private subscriptions: Subscription[] = [];

  applyCombineLatest() {
    const source1 = of('A', 'B', 'C','D');
    const source2 = of(1, 2, 3);

    const sub = combineLatest([source1, source2]).subscribe({
      next: result => {
        this.results = { combineLatest: result };
      },
      error: err => {
        this.errorMessage = `combineLatest failed: ${err.message ?? err}`;
      }
    });
    this.subscriptions.push(sub);
  }

  applyConcat() {
    const source1 = of(1, 2, 3);
    const source2 = of(4, 5, 6);

    const sub = concat(source1, source2).subscribe({
      next: result => {
        this.results = {concat: result};
      },
      error: err => {
        this.errorMessage = `concat failed: ${err.message ?? err}`;
      }
    });
    this.subscriptions.push(sub);
  }

  applyMerge() {
    const source1 = of('A', 'B', 'C');
    const source2 = of(1, 2, 3);

    const sub = merge(source1, source2).subscribe({
      next: result => {
        console.log(result);
        this.results = { merge: result };
      },
      error: err => {
        this.errorMessage = `merge failed: ${err.message ?? err}`;
      }
    });
    this.subscriptions.push(sub);
  }

  applyRace() {
    const source1 = of('A').pipe(delay(1000));
    const source2 = of('B').pipe(delay(500));

    const sub = race(source1, source2).subscribe({
      next: result => {
        this.results = { race: result };
      },
      error: err => {
        this.errorMessage = `race failed: ${err.message ?? err}`;
      }
    });
    this.subscriptions.push(sub);
  }

  applyStartWith() {
    const source = of(1, 2, 3);

    const sub = source.pipe(startWith(0)).subscribe({
      next: result => {
        this.results = { startWith: result };
      },
      error: err => {
        this.errorMessage = `startWith failed: ${err.message ?? err}`;
      }
    });
    this.subscriptions.push(sub);
  }

  applyWithLatestFrom() {
    const source1 = interval(1000);
    const source2 = interval(3000);

    const sub = source1.pipe(withLatestFrom(source2)).subscribe({
      next: result => {
        this.results = { withLatestFrom: result };
      },
      error: err => {
        this.errorMessage = `withLatestFrom failed: ${err.message ?? err}`;
      }
    });
    this.subscriptions.push(sub);
  }

  applyZip() {
    const source1 = of('A', 'B', 'C', 'D');
    const source2 = of(1, 2, 3);
    const sub = zip(source1, source2).subscribe({
      next: result => {
        this.results = { zip: result };
      },
      error: err => {
        this.errorMessage = `zip failed: ${err.message ?? err}`;
      }
    });
    this.subscriptions.push(sub);
  }

  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
}
