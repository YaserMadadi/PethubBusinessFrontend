
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { ExceptionProcedure } from '.';


@Injectable({ providedIn: 'root' })
export class ExceptionProcedureServiceCollection extends ServiceCollection<ExceptionProcedure> implements IServiceCollection<ExceptionProcedure> {

  constructor() {
    super(inject(API_Operation<ExceptionProcedure>));
  }

  //#region CollectionMethods

	//#endregion
}
