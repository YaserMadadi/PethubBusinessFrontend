
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { PaymentStatus } from '.';
import { Payment, PaymentBuilder } from '../payment';
import { Refund, RefundBuilder } from '../refund';


@Injectable({ providedIn: 'root' })
export class PaymentStatusServiceCollection extends ServiceCollection<PaymentStatus> implements IServiceCollection<PaymentStatus> {

  constructor() {
    super(inject(API_Operation<PaymentStatus>));
  }

  //#region CollectionMethods

  CollectionOfPayment(paymentStatus_id: number, payment: Payment = PaymentBuilder.BuildSeekInstance()): Observable<Payment[]> {
    return super.CollectionOf<Payment>(new PaymentStatus(paymentStatus_id), payment);
  }

  CollectionOfRefund(paymentStatus_id: number, refund: Refund = RefundBuilder.BuildSeekInstance()): Observable<Refund[]> {
    return super.CollectionOf<Refund>(new PaymentStatus(paymentStatus_id), refund);
  }

	//#endregion
}
