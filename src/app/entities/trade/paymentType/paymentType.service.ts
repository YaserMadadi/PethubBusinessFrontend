

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { PaymentType, PaymentTypeBuilder } from '.';



@Injectable({ providedIn: 'root' })
export class PaymentTypeService extends Service<PaymentType> implements IService<PaymentType> {

  constructor(){
    super(PaymentType.Info, inject(PaymentTypeBuilder));
  }

  

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<PaymentType> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<PaymentType[]> {
    return super.RetrieveAll();
  }

  override Save(paymentType: PaymentType): Observable<PaymentType> {
    if (!PaymentType.Validate(paymentType)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(paymentType);
    }
    return super.Save(paymentType);
  }

  override SaveAttached(paymentType: PaymentType): Observable<PaymentType> {
    if (!PaymentType.Validate(paymentType)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(paymentType);
    }
    return super.SaveAttached(paymentType);
  }

  override SaveCollection(paymentTypeList: PaymentType[]): Observable<Result> {
    return super.SaveCollection(paymentTypeList);
  }

  override Delete(paymentType: PaymentType): Observable<boolean> {
    return super.Delete(paymentType);
  }

  override Seek(paymentType: PaymentType = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<PaymentType[]> {
    return super.Seek(paymentType); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(paymentType: PaymentType): Observable<PaymentType> {
    return super.SeekLast(paymentType);
  }

  override SeekByValue(value: string = ''): Observable<PaymentType[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
