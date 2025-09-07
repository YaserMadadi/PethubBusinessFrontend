

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { DiscountType, DiscountTypeBuilder } from '.';



@Injectable({ providedIn: 'root' })
export class DiscountTypeService extends Service<DiscountType> implements IService<DiscountType> {

  constructor(){
    super(DiscountType.Info, inject(DiscountTypeBuilder));
  }

  

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<DiscountType> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<DiscountType[]> {
    return super.RetrieveAll();
  }

  override Save(discountType: DiscountType): Observable<DiscountType> {
    if (!DiscountType.Validate(discountType)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(discountType);
    }
    return super.Save(discountType);
  }

  override SaveAttached(discountType: DiscountType): Observable<DiscountType> {
    if (!DiscountType.Validate(discountType)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(discountType);
    }
    return super.SaveAttached(discountType);
  }

  override SaveCollection(discountTypeList: DiscountType[]): Observable<Result> {
    return super.SaveCollection(discountTypeList);
  }

  override Delete(discountType: DiscountType): Observable<boolean> {
    return super.Delete(discountType);
  }

  override Seek(discountType: DiscountType = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<DiscountType[]> {
    return super.Seek(discountType); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(discountType: DiscountType): Observable<DiscountType> {
    return super.SeekLast(discountType);
  }

  override SeekByValue(value: string = ''): Observable<DiscountType[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
