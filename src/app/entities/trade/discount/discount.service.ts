

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { Discount, DiscountBuilder } from '.';

import { DiscountTypeService } from '../discountType';


@Injectable({ providedIn: 'root' })
export class DiscountService extends Service<Discount> implements IService<Discount> {

  constructor(){
    super(Discount.Info, inject(DiscountBuilder));
  }

  public discountTypeService: DiscountTypeService = inject(DiscountTypeService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<Discount> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<Discount[]> {
    return super.RetrieveAll();
  }

  override Save(discount: Discount): Observable<Discount> {
    if (!Discount.Validate(discount)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(discount);
    }
    return super.Save(discount);
  }

  override SaveAttached(discount: Discount): Observable<Discount> {
    if (!Discount.Validate(discount)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(discount);
    }
    return super.SaveAttached(discount);
  }

  override SaveCollection(discountList: Discount[]): Observable<Result> {
    return super.SaveCollection(discountList);
  }

  override Delete(discount: Discount): Observable<boolean> {
    return super.Delete(discount);
  }

  override Seek(discount: Discount = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<Discount[]> {
    return super.Seek(discount); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(discount: Discount): Observable<Discount> {
    return super.SeekLast(discount);
  }

  override SeekByValue(value: string = ''): Observable<Discount[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
