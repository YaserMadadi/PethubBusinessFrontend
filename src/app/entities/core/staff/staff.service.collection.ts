
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { Staff } from '.';
import { StaffPermission, StaffPermissionBuilder } from '../staffPermission';
import { StaffRole, StaffRoleBuilder } from '../staffRole';


@Injectable({ providedIn: 'root' })
export class StaffServiceCollection extends ServiceCollection<Staff> implements IServiceCollection<Staff> {

  constructor() {
    super(inject(API_Operation<Staff>));
  }

  //#region CollectionMethods

  CollectionOfStaffPermission(staff_id: number, staffPermission: StaffPermission = StaffPermissionBuilder.BuildSeekInstance()): Observable<StaffPermission[]> {
    return super.CollectionOf<StaffPermission>(new Staff(staff_id), staffPermission);
  }

  CollectionOfStaffRole(staff_id: number, staffRole: StaffRole = StaffRoleBuilder.BuildSeekInstance()): Observable<StaffRole[]> {
    return super.CollectionOf<StaffRole>(new Staff(staff_id), staffRole);
  }

	//#endregion
}
