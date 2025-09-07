
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { Payment } from '.';
import { Refund, RefundBuilder } from '../refund';


@Injectable({ providedIn: 'root' })
export class PaymentServiceCollection extends ServiceCollection<Payment> implements IServiceCollection<Payment> {

  constructor() {
    super(inject(API_Operation<Payment>));
  }

  //#region CollectionMethods

  CollectionOfRefund(payment_id: number, refund: Refund = RefundBuilder.BuildSeekInstance()): Observable<Refund[]> {
    return super.CollectionOf<Refund>(new Payment(payment_id), refund);
  }

	//#endregion
}
