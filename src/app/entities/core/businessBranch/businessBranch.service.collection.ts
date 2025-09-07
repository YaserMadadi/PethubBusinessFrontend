
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { BusinessBranch } from '.';


@Injectable({ providedIn: 'root' })
export class BusinessBranchServiceCollection extends ServiceCollection<BusinessBranch> implements IServiceCollection<BusinessBranch> {

  constructor() {
    super(inject(API_Operation<BusinessBranch>));
  }

  //#region CollectionMethods

	//#endregion
}
