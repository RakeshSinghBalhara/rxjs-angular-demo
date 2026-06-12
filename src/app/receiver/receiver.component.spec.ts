import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReceiverComponent } from './receiver.component';
import { SharedService } from '../shared.service';

describe('ReceiverComponent', () => {
  let component: ReceiverComponent;
  let fixture: ComponentFixture<ReceiverComponent>;
  let sharedService: SharedService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReceiverComponent],
      providers: [SharedService],
    }).compileComponents();

    fixture = TestBed.createComponent(ReceiverComponent);
    component = fixture.componentInstance;
    sharedService = TestBed.inject(SharedService);
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should have empty initial receivedValue', () => {
    fixture.detectChanges();
    expect(component.receivedValue).toBe('');
  });

  it('should subscribe to SharedService and receive values on init', () => {
    sharedService.sendValue('hello');
    fixture.detectChanges();
    expect(component.receivedValue).toBe('hello');
  });

  it('should update receivedValue when SharedService emits new values', () => {
    fixture.detectChanges();
    sharedService.sendValue('first');
    expect(component.receivedValue).toBe('first');
    sharedService.sendValue('second');
    expect(component.receivedValue).toBe('second');
  });
});
