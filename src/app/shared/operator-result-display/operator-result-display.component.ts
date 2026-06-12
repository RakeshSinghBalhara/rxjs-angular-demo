import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-operator-result-display',
  templateUrl: './operator-result-display.component.html',
})
export class OperatorResultDisplayComponent {
  @Input() results: Record<string, unknown> = {};

  get resultKeys(): string[] {
    return Object.keys(this.results);
  }
}
