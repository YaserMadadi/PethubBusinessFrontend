
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { DailyViewReport } from '.';


@Injectable({ providedIn: 'root' })
export class DailyViewReportServiceCollection extends ServiceCollection<DailyViewReport> implements IServiceCollection<DailyViewReport> {

  constructor() {
    super(inject(API_Operation<DailyViewReport>));
  }

  //#region CollectionMethods

	//#endregion
}
