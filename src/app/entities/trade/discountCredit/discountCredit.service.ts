

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { DiscountCredit, DiscountCreditBuilder } from '.';

import { BusinessOwnerProfileService } from '../../core/businessOwnerProfile';
import { DiscountService } from '../discount';


@Injectable({ providedIn: 'root' })
export class DiscountCreditService extends Service<DiscountCredit> implements IService<DiscountCredit> {

  constructor(){
    super(DiscountCredit.Info, inject(DiscountCreditBuilder));
  }

  public businessOwnerProfileService: BusinessOwnerProfileService = inject(BusinessOwnerProfileService);

	public discountService: DiscountService = inject(DiscountService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<DiscountCredit> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<DiscountCredit[]> {
    return super.RetrieveAll();
  }

  override Save(discountCredit: DiscountCredit): Observable<DiscountCredit> {
    if (!DiscountCredit.Validate(discountCredit)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(discountCredit);
    }
    return super.Save(discountCredit);
  }

  override SaveAttached(discountCredit: DiscountCredit): Observable<DiscountCredit> {
    if (!DiscountCredit.Validate(discountCredit)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(discountCredit);
    }
    return super.SaveAttached(discountCredit);
  }

  override SaveCollection(discountCreditList: DiscountCredit[]): Observable<Result> {
    return super.SaveCollection(discountCreditList);
  }

  override Delete(discountCredit: DiscountCredit): Observable<boolean> {
    return super.Delete(discountCredit);
  }

  override Seek(discountCredit: DiscountCredit = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<DiscountCredit[]> {
    return super.Seek(discountCredit); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(discountCredit: DiscountCredit): Observable<DiscountCredit> {
    return super.SeekLast(discountCredit);
  }

  override SeekByValue(value: string = ''): Observable<DiscountCredit[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
