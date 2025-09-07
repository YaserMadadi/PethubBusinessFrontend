

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { PaymentStatus, PaymentStatusBuilder } from '.';



@Injectable({ providedIn: 'root' })
export class PaymentStatusService extends Service<PaymentStatus> implements IService<PaymentStatus> {

  constructor(){
    super(PaymentStatus.Info, inject(PaymentStatusBuilder));
  }

  

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<PaymentStatus> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<PaymentStatus[]> {
    return super.RetrieveAll();
  }

  override Save(paymentStatus: PaymentStatus): Observable<PaymentStatus> {
    if (!PaymentStatus.Validate(paymentStatus)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(paymentStatus);
    }
    return super.Save(paymentStatus);
  }

  override SaveAttached(paymentStatus: PaymentStatus): Observable<PaymentStatus> {
    if (!PaymentStatus.Validate(paymentStatus)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(paymentStatus);
    }
    return super.SaveAttached(paymentStatus);
  }

  override SaveCollection(paymentStatusList: PaymentStatus[]): Observable<Result> {
    return super.SaveCollection(paymentStatusList);
  }

  override Delete(paymentStatus: PaymentStatus): Observable<boolean> {
    return super.Delete(paymentStatus);
  }

  override Seek(paymentStatus: PaymentStatus = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<PaymentStatus[]> {
    return super.Seek(paymentStatus); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(paymentStatus: PaymentStatus): Observable<PaymentStatus> {
    return super.SeekLast(paymentStatus);
  }

  override SeekByValue(value: string = ''): Observable<PaymentStatus[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
