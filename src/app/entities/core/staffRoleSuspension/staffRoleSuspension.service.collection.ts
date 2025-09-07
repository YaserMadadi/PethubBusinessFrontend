
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { StaffRoleSuspension } from '.';
import { StaffRoleSuspensionResolve, StaffRoleSuspensionResolveBuilder } from '../staffRoleSuspensionResolve';


@Injectable({ providedIn: 'root' })
export class StaffRoleSuspensionServiceCollection extends ServiceCollection<StaffRoleSuspension> implements IServiceCollection<StaffRoleSuspension> {

  constructor() {
    super(inject(API_Operation<StaffRoleSuspension>));
  }

  //#region CollectionMethods

  CollectionOfStaffRoleSuspensionResolve(staffRoleSuspension_id: number, staffRoleSuspensionResolve: StaffRoleSuspensionResolve = StaffRoleSuspensionResolveBuilder.BuildSeekInstance()): Observable<StaffRoleSuspensionResolve[]> {
    return super.CollectionOf<StaffRoleSuspensionResolve>(new StaffRoleSuspension(staffRoleSuspension_id), staffRoleSuspensionResolve);
  }

	//#endregion
}
