

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { Plan, PlanBuilder } from '.';

import { AdvertisementTypeService } from '../advertisementType';
import { DurationService } from '../duration';
import { PlacementService } from '../placement';


@Injectable({ providedIn: 'root' })
export class PlanService extends Service<Plan> implements IService<Plan> {

  constructor(){
    super(Plan.Info, inject(PlanBuilder));
  }

  public advertisementTypeService: AdvertisementTypeService = inject(AdvertisementTypeService);

	public durationService: DurationService = inject(DurationService);

	public placementService: PlacementService = inject(PlacementService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<Plan> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<Plan[]> {
    return super.RetrieveAll();
  }

  override Save(plan: Plan): Observable<Plan> {
    if (!Plan.Validate(plan)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(plan);
    }
    return super.Save(plan);
  }

  override SaveAttached(plan: Plan): Observable<Plan> {
    if (!Plan.Validate(plan)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(plan);
    }
    return super.SaveAttached(plan);
  }

  override SaveCollection(planList: Plan[]): Observable<Result> {
    return super.SaveCollection(planList);
  }

  override Delete(plan: Plan): Observable<boolean> {
    return super.Delete(plan);
  }

  override Seek(plan: Plan = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<Plan[]> {
    return super.Seek(plan); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(plan: Plan): Observable<Plan> {
    return super.SeekLast(plan);
  }

  override SeekByValue(value: string = ''): Observable<Plan[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
