

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { StaffRoleSuspension } from '.';


@Injectable({ providedIn: 'root' })
export class StaffRoleSuspensionBuilder extends ServiceBuilder<StaffRoleSuspension> implements IServiceBuilder<StaffRoleSuspension> {

  constructor() {
        super();
    }

  
  BuildInstance(): StaffRoleSuspension;
  BuildInstance(id: number): StaffRoleSuspension;
  BuildInstance(id: number, descriptor: string): StaffRoleSuspension;
  BuildInstance(id: number = 0, descriptor: string = ''): StaffRoleSuspension {
    return new StaffRoleSuspension(id, descriptor);
  }

  BuildSeekInstance(): StaffRoleSuspension {
    return StaffRoleSuspensionBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): StaffRoleSuspension {
    let staffRoleSuspension = new StaffRoleSuspension();
    staffRoleSuspension.staffRole = undefined;
		staffRoleSuspension.time = undefined;
		staffRoleSuspension.isSolved = undefined;
    return staffRoleSuspension;
  }
}