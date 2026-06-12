import {Component, OnDestroy, OnInit} from '@angular/core';
import {Subscription} from 'rxjs';
import {SharedService} from "../shared.service";

@Component({
  selector: 'app-receiver',
  templateUrl: './receiver.component.html',
  styleUrls: ['./receiver.component.scss']
})
export class ReceiverComponent implements OnInit, OnDestroy {
  receivedValue: string = '';
  errorMessage: string | null = null;
  private subscription: Subscription | undefined;

  constructor(private sharedService: SharedService) {}

  ngOnInit() {
    this.subscription = this.sharedService.getValue().subscribe({
      next: value => {
        this.receivedValue = value;
      },
      error: err => {
        this.errorMessage = `Failed to receive value: ${err.message ?? err}`;
      }
    });
  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }
}
