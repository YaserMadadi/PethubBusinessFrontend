
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { Entity } from '.';
import { RolePermission, RolePermissionBuilder } from '../../core/rolePermission';
import { StaffPermission, StaffPermissionBuilder } from '../../core/staffPermission';


@Injectable({ providedIn: 'root' })
export class EntityServiceCollection extends ServiceCollection<Entity> implements IServiceCollection<Entity> {

  constructor() {
    super(inject(API_Operation<Entity>));
  }

  //#region CollectionMethods

  CollectionOfRolePermission(entity_id: number, rolePermission: RolePermission = RolePermissionBuilder.BuildSeekInstance()): Observable<RolePermission[]> {
    return super.CollectionOf<RolePermission>(new Entity(entity_id), rolePermission);
  }

  CollectionOfStaffPermission(entity_id: number, staffPermission: StaffPermission = StaffPermissionBuilder.BuildSeekInstance()): Observable<StaffPermission[]> {
    return super.CollectionOf<StaffPermission>(new Entity(entity_id), staffPermission);
  }

	//#endregion
}
