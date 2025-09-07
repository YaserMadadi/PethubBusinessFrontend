
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { WeekDay } from '.';
import { BusinessActiveTime, BusinessActiveTimeBuilder } from '../businessActiveTime';


@Injectable({ providedIn: 'root' })
export class WeekDayServiceCollection extends ServiceCollection<WeekDay> implements IServiceCollection<WeekDay> {

  constructor() {
    super(inject(API_Operation<WeekDay>));
  }

  //#region CollectionMethods

  CollectionOfBusinessActiveTime(weekDay_id: number, businessActiveTime: BusinessActiveTime = BusinessActiveTimeBuilder.BuildSeekInstance()): Observable<BusinessActiveTime[]> {
    return super.CollectionOf<BusinessActiveTime>(new WeekDay(weekDay_id), businessActiveTime);
  }

	//#endregion
}
