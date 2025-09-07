

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { DailyViewReport } from '.';


@Injectable({ providedIn: 'root' })
export class DailyViewReportBuilder extends ServiceBuilder<DailyViewReport> implements IServiceBuilder<DailyViewReport> {

  constructor() {
        super();
    }

  
  BuildInstance(): DailyViewReport;
  BuildInstance(id: number): DailyViewReport;
  BuildInstance(id: number, descriptor: string): DailyViewReport;
  BuildInstance(id: number = 0, descriptor: string = ''): DailyViewReport {
    return new DailyViewReport(id, descriptor);
  }

  BuildSeekInstance(): DailyViewReport {
    return DailyViewReportBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): DailyViewReport {
    let dailyViewReport = new DailyViewReport();
    dailyViewReport.business = undefined;
		dailyViewReport.date = undefined;
    return dailyViewReport;
  }
}