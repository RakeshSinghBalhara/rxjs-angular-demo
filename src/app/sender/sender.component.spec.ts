import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { SenderComponent } from './sender.component';
import { SharedService } from '../shared.service';

describe('SenderComponent', () => {
  let component: SenderComponent;
  let fixture: ComponentFixture<SenderComponent>;
  let sharedService: SharedService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SenderComponent],
      imports: [FormsModule],
      providers: [SharedService],
    }).compileComponents();

    fixture = TestBed.createComponent(SenderComponent);
    component = fixture.componentInstance;
    sharedService = TestBed.inject(SharedService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have empty initial inputValue', () => {
    expect(component.inputValue).toBe('');
  });

  describe('sendValue', () => {
    it('should call sharedService.sendValue with inputValue', () => {
      spyOn(sharedService, 'sendValue');
      component.inputValue = 'test message';
      component.sendValue();
      expect(sharedService.sendValue).toHaveBeenCalledWith('test message');
    });

    it('should send empty string when inputValue is empty', () => {
      spyOn(sharedService, 'sendValue');
      component.sendValue();
      expect(sharedService.sendValue).toHaveBeenCalledWith('');
    });
  });
});
