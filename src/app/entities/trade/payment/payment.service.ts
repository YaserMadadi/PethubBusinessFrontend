

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { Payment, PaymentBuilder } from '.';

import { InvoiceService } from '../invoice';
import { PaymentStatusService } from '../paymentStatus';
import { PaymentTypeService } from '../paymentType';


@Injectable({ providedIn: 'root' })
export class PaymentService extends Service<Payment> implements IService<Payment> {

  constructor(){
    super(Payment.Info, inject(PaymentBuilder));
  }

  public invoiceService: InvoiceService = inject(InvoiceService);

	public paymentStatusService: PaymentStatusService = inject(PaymentStatusService);

	public paymentTypeService: PaymentTypeService = inject(PaymentTypeService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<Payment> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<Payment[]> {
    return super.RetrieveAll();
  }

  override Save(payment: Payment): Observable<Payment> {
    if (!Payment.Validate(payment)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(payment);
    }
    return super.Save(payment);
  }

  override SaveAttached(payment: Payment): Observable<Payment> {
    if (!Payment.Validate(payment)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(payment);
    }
    return super.SaveAttached(payment);
  }

  override SaveCollection(paymentList: Payment[]): Observable<Result> {
    return super.SaveCollection(paymentList);
  }

  override Delete(payment: Payment): Observable<boolean> {
    return super.Delete(payment);
  }

  override Seek(payment: Payment = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<Payment[]> {
    return super.Seek(payment); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(payment: Payment): Observable<Payment> {
    return super.SeekLast(payment);
  }

  override SeekByValue(value: string = ''): Observable<Payment[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
