
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { Placement } from '.';
import { Plan, PlanBuilder } from '../plan';


@Injectable({ providedIn: 'root' })
export class PlacementServiceCollection extends ServiceCollection<Placement> implements IServiceCollection<Placement> {

  constructor() {
    super(inject(API_Operation<Placement>));
  }

  //#region CollectionMethods

  CollectionOfPlan(placement_id: number, plan: Plan = PlanBuilder.BuildSeekInstance()): Observable<Plan[]> {
    return super.CollectionOf<Plan>(new Placement(placement_id), plan);
  }

	//#endregion
}
