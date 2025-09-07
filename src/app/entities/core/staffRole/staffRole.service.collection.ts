
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { StaffRole } from '.';
import { StaffRoleSuspension, StaffRoleSuspensionBuilder } from '../staffRoleSuspension';


@Injectable({ providedIn: 'root' })
export class StaffRoleServiceCollection extends ServiceCollection<StaffRole> implements IServiceCollection<StaffRole> {

  constructor() {
    super(inject(API_Operation<StaffRole>));
  }

  //#region CollectionMethods

  CollectionOfStaffRoleSuspension(staffRole_id: number, staffRoleSuspension: StaffRoleSuspension = StaffRoleSuspensionBuilder.BuildSeekInstance()): Observable<StaffRoleSuspension[]> {
    return super.CollectionOf<StaffRoleSuspension>(new StaffRole(staffRole_id), staffRoleSuspension);
  }

	//#endregion
}
