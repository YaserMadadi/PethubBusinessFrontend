

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { StaffRole } from '.';


@Injectable({ providedIn: 'root' })
export class StaffRoleBuilder extends ServiceBuilder<StaffRole> implements IServiceBuilder<StaffRole> {

  constructor() {
        super();
    }

  
  BuildInstance(): StaffRole;
  BuildInstance(id: number): StaffRole;
  BuildInstance(id: number, descriptor: string): StaffRole;
  BuildInstance(id: number = 0, descriptor: string = ''): StaffRole {
    return new StaffRole(id, descriptor);
  }

  BuildSeekInstance(): StaffRole {
    return StaffRoleBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): StaffRole {
    let staffRole = new StaffRole();
    staffRole.staff = undefined;
		staffRole.role = undefined;
		staffRole.isSuspend = undefined;
		staffRole.assignDate = undefined;
    return staffRole;
  }
}