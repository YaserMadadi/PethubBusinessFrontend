

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { Plan } from '.';


@Injectable({ providedIn: 'root' })
export class PlanBuilder extends ServiceBuilder<Plan> implements IServiceBuilder<Plan> {

  constructor() {
        super();
    }

  
  BuildInstance(): Plan;
  BuildInstance(id: number): Plan;
  BuildInstance(id: number, descriptor: string): Plan;
  BuildInstance(id: number = 0, descriptor: string = ''): Plan {
    return new Plan(id, descriptor);
  }

  BuildSeekInstance(): Plan {
    return PlanBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): Plan {
    let plan = new Plan();
    plan.advertisementType = undefined;
		plan.placement = undefined;
		plan.duration = undefined;
		plan.isActive = undefined;
    return plan;
  }
}