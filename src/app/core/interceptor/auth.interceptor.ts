import { inject, Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { SpinnerService } from '../service/loader.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
spinner = inject(SpinnerService)
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    this.spinner.show();
    debugger
    const cloned = req.clone({ setHeaders: { 'AUTH_BAGHETOOOOOOOO': 'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx' } });
    return next.handle(cloned).pipe(
      tap({
        next: (ev) => {
          if (ev instanceof HttpResponse) {
            this.spinner.hide();
          }
        },
        error: (err: HttpErrorResponse) => {
          console.error('HTTP Error', err);
          this.spinner.hide();
        }
      })
    );
  }
}
