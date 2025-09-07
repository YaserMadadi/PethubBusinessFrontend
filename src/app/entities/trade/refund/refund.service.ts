

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { Refund, RefundBuilder } from '.';

import { PaymentService } from '../payment';
import { PaymentStatusService } from '../paymentStatus';


@Injectable({ providedIn: 'root' })
export class RefundService extends Service<Refund> implements IService<Refund> {

  constructor(){
    super(Refund.Info, inject(RefundBuilder));
  }

  public paymentService: PaymentService = inject(PaymentService);

	public paymentStatusService: PaymentStatusService = inject(PaymentStatusService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<Refund> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<Refund[]> {
    return super.RetrieveAll();
  }

  override Save(refund: Refund): Observable<Refund> {
    if (!Refund.Validate(refund)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(refund);
    }
    return super.Save(refund);
  }

  override SaveAttached(refund: Refund): Observable<Refund> {
    if (!Refund.Validate(refund)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(refund);
    }
    return super.SaveAttached(refund);
  }

  override SaveCollection(refundList: Refund[]): Observable<Result> {
    return super.SaveCollection(refundList);
  }

  override Delete(refund: Refund): Observable<boolean> {
    return super.Delete(refund);
  }

  override Seek(refund: Refund = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<Refund[]> {
    return super.Seek(refund); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(refund: Refund): Observable<Refund> {
    return super.SeekLast(refund);
  }

  override SeekByValue(value: string = ''): Observable<Refund[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
