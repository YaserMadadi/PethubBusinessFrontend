
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { CheckConstraint } from '.';


@Injectable({ providedIn: 'root' })
export class CheckConstraintServiceCollection extends ServiceCollection<CheckConstraint> implements IServiceCollection<CheckConstraint> {

  constructor() {
    super(inject(API_Operation<CheckConstraint>));
  }

  //#region CollectionMethods

	//#endregion
}
