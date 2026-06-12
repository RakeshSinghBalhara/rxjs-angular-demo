import { Component } from '@angular/core';
import { combineLatest, concat, delay, interval, merge, of, race, startWith, withLatestFrom, zip } from 'rxjs';
import { BaseOperatorDemoComponent } from '../shared';

@Component({
  selector: 'app-combination-operators',
  templateUrl: './combination-operators.component.html',
  styleUrls: ['./combination-operators.component.scss']
})
export class CombinationOperatorsComponent extends BaseOperatorDemoComponent {
  applyCombineLatest() {
    const source1 = of('A', 'B', 'C', 'D');
    const source2 = of(1, 2, 3);

    this.displayResult('combineLatest', combineLatest([source1, source2]));
  }

  applyConcat() {
    const source1 = of(1, 2, 3);
    const source2 = of(4, 5, 6);

    this.displayResult('concat', concat(source1, source2));
  }

  applyMerge() {
    const source1 = of('A', 'B', 'C');
    const source2 = of(1, 2, 3);

    this.displayResult('merge', merge(source1, source2));
  }

  applyRace() {
    const source1 = of('A').pipe(delay(1000));
    const source2 = of('B').pipe(delay(500));

    this.displayResult('race', race(source1, source2));
  }

  applyStartWith() {
    const source = of(1, 2, 3);

    this.displayResult('startWith', source.pipe(startWith(0)));
  }

  applyWithLatestFrom() {
    const source1 = interval(1000);
    const source2 = interval(3000);

    this.displayResult('withLatestFrom', source1.pipe(withLatestFrom(source2)));
  }

  applyZip() {
    const source1 = of('A', 'B', 'C', 'D');
    const source2 = of(1, 2, 3);
    this.displayResult('zip', zip(source1, source2));
  }
}
