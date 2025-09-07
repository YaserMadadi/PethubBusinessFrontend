

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { ApplyDiscountCredit, ApplyDiscountCreditBuilder } from '.';

import { DiscountCreditService } from '../discountCredit';
import { InvoiceService } from '../invoice';


@Injectable({ providedIn: 'root' })
export class ApplyDiscountCreditService extends Service<ApplyDiscountCredit> implements IService<ApplyDiscountCredit> {

  constructor(){
    super(ApplyDiscountCredit.Info, inject(ApplyDiscountCreditBuilder));
  }

  public discountCreditService: DiscountCreditService = inject(DiscountCreditService);

	public invoiceService: InvoiceService = inject(InvoiceService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<ApplyDiscountCredit> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<ApplyDiscountCredit[]> {
    return super.RetrieveAll();
  }

  override Save(applyDiscountCredit: ApplyDiscountCredit): Observable<ApplyDiscountCredit> {
    if (!ApplyDiscountCredit.Validate(applyDiscountCredit)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(applyDiscountCredit);
    }
    return super.Save(applyDiscountCredit);
  }

  override SaveAttached(applyDiscountCredit: ApplyDiscountCredit): Observable<ApplyDiscountCredit> {
    if (!ApplyDiscountCredit.Validate(applyDiscountCredit)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(applyDiscountCredit);
    }
    return super.SaveAttached(applyDiscountCredit);
  }

  override SaveCollection(applyDiscountCreditList: ApplyDiscountCredit[]): Observable<Result> {
    return super.SaveCollection(applyDiscountCreditList);
  }

  override Delete(applyDiscountCredit: ApplyDiscountCredit): Observable<boolean> {
    return super.Delete(applyDiscountCredit);
  }

  override Seek(applyDiscountCredit: ApplyDiscountCredit = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<ApplyDiscountCredit[]> {
    return super.Seek(applyDiscountCredit); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(applyDiscountCredit: ApplyDiscountCredit): Observable<ApplyDiscountCredit> {
    return super.SeekLast(applyDiscountCredit);
  }

  override SeekByValue(value: string = ''): Observable<ApplyDiscountCredit[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
