
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { Role } from '.';
import { RolePermission, RolePermissionBuilder } from '../rolePermission';
import { StaffRole, StaffRoleBuilder } from '../staffRole';


@Injectable({ providedIn: 'root' })
export class RoleServiceCollection extends ServiceCollection<Role> implements IServiceCollection<Role> {

  constructor() {
    super(inject(API_Operation<Role>));
  }

  //#region CollectionMethods

  CollectionOfRolePermission(role_id: number, rolePermission: RolePermission = RolePermissionBuilder.BuildSeekInstance()): Observable<RolePermission[]> {
    return super.CollectionOf<RolePermission>(new Role(role_id), rolePermission);
  }

  CollectionOfStaffRole(role_id: number, staffRole: StaffRole = StaffRoleBuilder.BuildSeekInstance()): Observable<StaffRole[]> {
    return super.CollectionOf<StaffRole>(new Role(role_id), staffRole);
  }

	//#endregion
}
