import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpEvent } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize, Observable } from 'rxjs';
import { SpinnerService } from '../service/loader.service';

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn): Observable<HttpEvent<any>> => {
  const loader = inject(SpinnerService);
loader.show();
  const authReq = 
    req.clone({
      setHeaders: {
        'Content-Type': 'application/json',
        Authorization: `Bearer XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX`,
      },
    });

  return next(authReq).pipe(
    finalize(() => {
      
        loader.hide();
      
    })
  );
};
