
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { PaymentType } from '.';
import { Payment, PaymentBuilder } from '../payment';


@Injectable({ providedIn: 'root' })
export class PaymentTypeServiceCollection extends ServiceCollection<PaymentType> implements IServiceCollection<PaymentType> {

  constructor() {
    super(inject(API_Operation<PaymentType>));
  }

  //#region CollectionMethods

  CollectionOfPayment(paymentType_id: number, payment: Payment = PaymentBuilder.BuildSeekInstance()): Observable<Payment[]> {
    return super.CollectionOf<Payment>(new PaymentType(paymentType_id), payment);
  }

	//#endregion
}
