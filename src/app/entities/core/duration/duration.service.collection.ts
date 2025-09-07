
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { Duration } from '.';
import { Plan, PlanBuilder } from '../plan';


@Injectable({ providedIn: 'root' })
export class DurationServiceCollection extends ServiceCollection<Duration> implements IServiceCollection<Duration> {

  constructor() {
    super(inject(API_Operation<Duration>));
  }

  //#region CollectionMethods

  CollectionOfPlan(duration_id: number, plan: Plan = PlanBuilder.BuildSeekInstance()): Observable<Plan[]> {
    return super.CollectionOf<Plan>(new Duration(duration_id), plan);
  }

	//#endregion
}
