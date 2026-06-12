import { Component } from '@angular/core';
import {SharedService} from "../shared.service";

@Component({
  selector: 'app-sender',
  templateUrl: './sender.component.html',
  styleUrls: ['./sender.component.scss']
})
export class SenderComponent {
  inputValue: string = '';
  readonly MAX_INPUT_LENGTH = 256;

  constructor(private sharedService: SharedService) {}

  sendValue() {
    const sanitized = this.inputValue.trim().slice(0, this.MAX_INPUT_LENGTH);
    if (sanitized.length > 0) {
      this.sharedService.sendValue(sanitized);
    }
  }
}

