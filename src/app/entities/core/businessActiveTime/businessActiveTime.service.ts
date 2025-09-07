

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { BusinessActiveTime, BusinessActiveTimeBuilder } from '.';

import { BusinessService } from '../business';
import { WeekDayService } from '../weekDay';


@Injectable({ providedIn: 'root' })
export class BusinessActiveTimeService extends Service<BusinessActiveTime> implements IService<BusinessActiveTime> {

  constructor(){
    super(BusinessActiveTime.Info, inject(BusinessActiveTimeBuilder));
  }

  public businessService: BusinessService = inject(BusinessService);

	public weekDayService: WeekDayService = inject(WeekDayService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<BusinessActiveTime> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<BusinessActiveTime[]> {
    return super.RetrieveAll();
  }

  override Save(businessActiveTime: BusinessActiveTime): Observable<BusinessActiveTime> {
    if (!BusinessActiveTime.Validate(businessActiveTime)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(businessActiveTime);
    }
    return super.Save(businessActiveTime);
  }

  override SaveAttached(businessActiveTime: BusinessActiveTime): Observable<BusinessActiveTime> {
    if (!BusinessActiveTime.Validate(businessActiveTime)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(businessActiveTime);
    }
    return super.SaveAttached(businessActiveTime);
  }

  override SaveCollection(businessActiveTimeList: BusinessActiveTime[]): Observable<Result> {
    return super.SaveCollection(businessActiveTimeList);
  }

  override Delete(businessActiveTime: BusinessActiveTime): Observable<boolean> {
    return super.Delete(businessActiveTime);
  }

  override Seek(businessActiveTime: BusinessActiveTime = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<BusinessActiveTime[]> {
    return super.Seek(businessActiveTime); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(businessActiveTime: BusinessActiveTime): Observable<BusinessActiveTime> {
    return super.SeekLast(businessActiveTime);
  }

  override SeekByValue(value: string = ''): Observable<BusinessActiveTime[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
