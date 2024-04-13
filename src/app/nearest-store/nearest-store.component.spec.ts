import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NearestStoreComponent } from './nearest-store.component';

describe('NearestStoreComponent', () => {
  let component: NearestStoreComponent;
  let fixture: ComponentFixture<NearestStoreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NearestStoreComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NearestStoreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
