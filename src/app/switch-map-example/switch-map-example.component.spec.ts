import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { SwitchMapExampleComponent } from './switch-map-example.component';

describe('SwitchMapExampleComponent', () => {
  let component: SwitchMapExampleComponent;
  let fixture: ComponentFixture<SwitchMapExampleComponent>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SwitchMapExampleComponent],
      imports: [HttpClientTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(SwitchMapExampleComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have undefined response initially', () => {
    expect(component.response).toBeUndefined();
  });

  describe('startRequests', () => {
    it('should set response to Loading... initially', () => {
      component.startRequests();

      const postReq = httpMock.expectOne('https://jsonplaceholder.typicode.com/posts/1');
      expect(component.response).toBe('Loading...');
      postReq.flush({ userId: 1, id: 1, title: 'test', body: 'test body' });

      const userReq = httpMock.expectOne('https://jsonplaceholder.typicode.com/users/1');
      userReq.flush({ id: 1, name: 'Leanne Graham' });
    });

    it('should fetch post then fetch user using switchMap', () => {
      component.startRequests();

      const postReq = httpMock.expectOne('https://jsonplaceholder.typicode.com/posts/1');
      expect(postReq.request.method).toBe('GET');
      postReq.flush({ userId: 2, id: 1, title: 'test', body: 'test body' });

      const userReq = httpMock.expectOne('https://jsonplaceholder.typicode.com/users/2');
      expect(userReq.request.method).toBe('GET');
      userReq.flush({ id: 2, name: 'Ervin Howell' });

      expect(component.response).toBe('User Name: Ervin Howell');
    });

    it('should use the userId from the first response to fetch user', () => {
      component.startRequests();

      const postReq = httpMock.expectOne('https://jsonplaceholder.typicode.com/posts/1');
      postReq.flush({ userId: 5, id: 1, title: 'test', body: 'test body' });

      const userReq = httpMock.expectOne('https://jsonplaceholder.typicode.com/users/5');
      userReq.flush({ id: 5, name: 'Chelsey Dietrich' });

      expect(component.response).toBe('User Name: Chelsey Dietrich');
    });
  });
});
