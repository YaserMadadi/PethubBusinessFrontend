

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { Promotion, PromotionBuilder } from '.';

import { AdvertisementTypeService } from '../advertisementType';


@Injectable({ providedIn: 'root' })
export class PromotionService extends Service<Promotion> implements IService<Promotion> {

  constructor(){
    super(Promotion.Info, inject(PromotionBuilder));
  }

  public advertisementTypeService: AdvertisementTypeService = inject(AdvertisementTypeService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<Promotion> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<Promotion[]> {
    return super.RetrieveAll();
  }

  override Save(promotion: Promotion): Observable<Promotion> {
    if (!Promotion.Validate(promotion)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(promotion);
    }
    return super.Save(promotion);
  }

  override SaveAttached(promotion: Promotion): Observable<Promotion> {
    if (!Promotion.Validate(promotion)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(promotion);
    }
    return super.SaveAttached(promotion);
  }

  override SaveCollection(promotionList: Promotion[]): Observable<Result> {
    return super.SaveCollection(promotionList);
  }

  override Delete(promotion: Promotion): Observable<boolean> {
    return super.Delete(promotion);
  }

  override Seek(promotion: Promotion = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<Promotion[]> {
    return super.Seek(promotion); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(promotion: Promotion): Observable<Promotion> {
    return super.SeekLast(promotion);
  }

  override SeekByValue(value: string = ''): Observable<Promotion[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
