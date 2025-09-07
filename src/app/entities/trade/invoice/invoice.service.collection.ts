
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { Invoice } from '.';
import { ApplyDiscountCredit, ApplyDiscountCreditBuilder } from '../applyDiscountCredit';
import { Payment, PaymentBuilder } from '../payment';


@Injectable({ providedIn: 'root' })
export class InvoiceServiceCollection extends ServiceCollection<Invoice> implements IServiceCollection<Invoice> {

  constructor() {
    super(inject(API_Operation<Invoice>));
  }

  //#region CollectionMethods

  CollectionOfApplyDiscountCredit(invoice_id: number, applyDiscountCredit: ApplyDiscountCredit = ApplyDiscountCreditBuilder.BuildSeekInstance()): Observable<ApplyDiscountCredit[]> {
    return super.CollectionOf<ApplyDiscountCredit>(new Invoice(invoice_id), applyDiscountCredit);
  }

  CollectionOfPayment(invoice_id: number, payment: Payment = PaymentBuilder.BuildSeekInstance()): Observable<Payment[]> {
    return super.CollectionOf<Payment>(new Invoice(invoice_id), payment);
  }

	//#endregion
}
