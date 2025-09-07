

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { AdvertisementPlan, AdvertisementPlanBuilder } from '.';

import { AdvertisementService } from '../advertisement';
import { PlanService } from '../plan';
import { PromotionService } from '../promotion';
import { StatusService } from '../status';


@Injectable({ providedIn: 'root' })
export class AdvertisementPlanService extends Service<AdvertisementPlan> implements IService<AdvertisementPlan> {

  constructor(){
    super(AdvertisementPlan.Info, inject(AdvertisementPlanBuilder));
  }

  public advertisementService: AdvertisementService = inject(AdvertisementService);

	public planService: PlanService = inject(PlanService);

	public promotionService: PromotionService = inject(PromotionService);

	public statusService: StatusService = inject(StatusService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<AdvertisementPlan> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<AdvertisementPlan[]> {
    return super.RetrieveAll();
  }

  override Save(advertisementPlan: AdvertisementPlan): Observable<AdvertisementPlan> {
    if (!AdvertisementPlan.Validate(advertisementPlan)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(advertisementPlan);
    }
    return super.Save(advertisementPlan);
  }

  override SaveAttached(advertisementPlan: AdvertisementPlan): Observable<AdvertisementPlan> {
    if (!AdvertisementPlan.Validate(advertisementPlan)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(advertisementPlan);
    }
    return super.SaveAttached(advertisementPlan);
  }

  override SaveCollection(advertisementPlanList: AdvertisementPlan[]): Observable<Result> {
    return super.SaveCollection(advertisementPlanList);
  }

  override Delete(advertisementPlan: AdvertisementPlan): Observable<boolean> {
    return super.Delete(advertisementPlan);
  }

  override Seek(advertisementPlan: AdvertisementPlan = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<AdvertisementPlan[]> {
    return super.Seek(advertisementPlan); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(advertisementPlan: AdvertisementPlan): Observable<AdvertisementPlan> {
    return super.SeekLast(advertisementPlan);
  }

  override SeekByValue(value: string = ''): Observable<AdvertisementPlan[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
