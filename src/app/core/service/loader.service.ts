import { Injectable, signal } from '@angular/core';

@Injectable()
export class SpinnerService {
  private _loading = signal(false);
  readonly loading = this._loading;

  show() { this._loading.set(true); }
  hide() { 
    
    setTimeout(()=>{
 this._loading.set(false); 
    },2000)
   }
}
