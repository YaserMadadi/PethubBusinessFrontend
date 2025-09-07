
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { ExceptionBackend } from '.';


@Injectable({ providedIn: 'root' })
export class ExceptionBackendServiceCollection extends ServiceCollection<ExceptionBackend> implements IServiceCollection<ExceptionBackend> {

  constructor() {
    super(inject(API_Operation<ExceptionBackend>));
  }

  //#region CollectionMethods

	//#endregion
}
