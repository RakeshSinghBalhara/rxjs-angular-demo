import { Component, OnDestroy } from '@angular/core';
import { Observable, Subscription } from 'rxjs';

@Component({ template: '' })
export abstract class BaseOperatorDemoComponent implements OnDestroy {
  results: Record<string, unknown> = {};
  protected subscriptions: Subscription[] = [];

  protected displayResult(key: string, source$: Observable<unknown>): void {
    const subscription = source$.subscribe(value => {
      this.results = { ...this.results, [key]: value };
    });
    this.subscriptions.push(subscription);
  }

  protected clearResults(): void {
    this.results = {};
  }

  protected unsubscribeAll(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
    this.subscriptions = [];
  }

  ngOnDestroy(): void {
    this.unsubscribeAll();
  }
}
