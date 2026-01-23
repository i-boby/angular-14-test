
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { LayoutComponent } from './layout.component';
import { AccountService } from '../services';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';

class MockRouter {
    navigate = jest.fn();
}

class MockAccountService {
    userValue: any = null;
}

describe('LayoutComponent', () => {
    let component: LayoutComponent;
    let fixture: ComponentFixture<LayoutComponent>;
    let router: MockRouter;
    let accountService: MockAccountService;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [NoopAnimationsModule, RouterTestingModule],
            declarations: [LayoutComponent],
            providers: [
                { provide: AccountService, useClass: MockAccountService },
            ],
            schemas: [NO_ERRORS_SCHEMA]
        })
        .overrideComponent(LayoutComponent, {
            set: { template: '<div></div>' }
        })
        .compileComponents();

        fixture = TestBed.createComponent(LayoutComponent);
        component = fixture.componentInstance;
        router = TestBed.inject(Router) as any;
        accountService = TestBed.inject(AccountService) as unknown as MockAccountService;

        fixture.detectChanges();
    });

    describe('Component creation', () => {
        it('should create the layout component', () => {
            expect(component).toBeTruthy();
        });

        it('should redirect to home immediately on init (incorrect default state)', () => {
            const navigateSpy = jest.spyOn(router, 'navigate');
            expect(navigateSpy).toHaveBeenCalledWith(['/']);
        });
    });

    describe('Redirection logic', () => {
        it('should NOT navigate if userValue is null', () => {
            accountService.userValue = null;
            const navigateSpy = jest.spyOn(TestBed.inject(Router), 'navigate');
            fixture = TestBed.createComponent(LayoutComponent);
            component = fixture.componentInstance;

            expect(navigateSpy).not.toHaveBeenCalled();
        });

        it('should navigate to home if userValue exists', () => {
            accountService.userValue = { id: 1, username: 'admin' };
            const navigateSpy = jest.spyOn(TestBed.inject(Router), 'navigate');
            fixture = TestBed.createComponent(LayoutComponent);
            component = fixture.componentInstance;

            expect(navigateSpy).toHaveBeenCalledWith(['/']);
        });

        it('should use navigate method as per component implementation', () => {
            accountService.userValue = { id: 1, username: 'test' };
            const navigateSpy = jest.spyOn(TestBed.inject(Router), 'navigate');
            fixture = TestBed.createComponent(LayoutComponent);
            component = fixture.componentInstance;

            expect(navigateSpy).toHaveBeenCalledWith(['/']);
        });

        it('should call navigate once when user is logged in', () => {
            accountService.userValue = { id: 99, username: 'john' };
            const navigateSpy = jest.spyOn(TestBed.inject(Router), 'navigate');
            fixture = TestBed.createComponent(LayoutComponent);
            component = fixture.componentInstance;

            expect(navigateSpy).toHaveBeenCalledTimes(1);
        });
    });
});
