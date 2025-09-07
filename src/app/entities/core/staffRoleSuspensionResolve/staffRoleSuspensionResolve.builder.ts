

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { StaffRoleSuspensionResolve } from '.';


@Injectable({ providedIn: 'root' })
export class StaffRoleSuspensionResolveBuilder extends ServiceBuilder<StaffRoleSuspensionResolve> implements IServiceBuilder<StaffRoleSuspensionResolve> {

  constructor() {
        super();
    }

  
  BuildInstance(): StaffRoleSuspensionResolve;
  BuildInstance(id: number): StaffRoleSuspensionResolve;
  BuildInstance(id: number, descriptor: string): StaffRoleSuspensionResolve;
  BuildInstance(id: number = 0, descriptor: string = ''): StaffRoleSuspensionResolve {
    return new StaffRoleSuspensionResolve(id, descriptor);
  }

  BuildSeekInstance(): StaffRoleSuspensionResolve {
    return StaffRoleSuspensionResolveBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): StaffRoleSuspensionResolve {
    let staffRoleSuspensionResolve = new StaffRoleSuspensionResolve();
    staffRoleSuspensionResolve.staffRoleSuspension = undefined;
		staffRoleSuspensionResolve.time = undefined;
    return staffRoleSuspensionResolve;
  }
}