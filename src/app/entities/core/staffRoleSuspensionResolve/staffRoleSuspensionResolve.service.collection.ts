
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { StaffRoleSuspensionResolve } from '.';


@Injectable({ providedIn: 'root' })
export class StaffRoleSuspensionResolveServiceCollection extends ServiceCollection<StaffRoleSuspensionResolve> implements IServiceCollection<StaffRoleSuspensionResolve> {

  constructor() {
    super(inject(API_Operation<StaffRoleSuspensionResolve>));
  }

  //#region CollectionMethods

	//#endregion
}
