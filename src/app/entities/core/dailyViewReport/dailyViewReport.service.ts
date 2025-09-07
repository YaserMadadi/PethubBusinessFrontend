

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { DailyViewReport, DailyViewReportBuilder } from '.';

import { BusinessService } from '../business';


@Injectable({ providedIn: 'root' })
export class DailyViewReportService extends Service<DailyViewReport> implements IService<DailyViewReport> {

  constructor(){
    super(DailyViewReport.Info, inject(DailyViewReportBuilder));
  }

  public businessService: BusinessService = inject(BusinessService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<DailyViewReport> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<DailyViewReport[]> {
    return super.RetrieveAll();
  }

  override Save(dailyViewReport: DailyViewReport): Observable<DailyViewReport> {
    if (!DailyViewReport.Validate(dailyViewReport)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(dailyViewReport);
    }
    return super.Save(dailyViewReport);
  }

  override SaveAttached(dailyViewReport: DailyViewReport): Observable<DailyViewReport> {
    if (!DailyViewReport.Validate(dailyViewReport)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(dailyViewReport);
    }
    return super.SaveAttached(dailyViewReport);
  }

  override SaveCollection(dailyViewReportList: DailyViewReport[]): Observable<Result> {
    return super.SaveCollection(dailyViewReportList);
  }

  override Delete(dailyViewReport: DailyViewReport): Observable<boolean> {
    return super.Delete(dailyViewReport);
  }

  override Seek(dailyViewReport: DailyViewReport = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<DailyViewReport[]> {
    return super.Seek(dailyViewReport); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(dailyViewReport: DailyViewReport): Observable<DailyViewReport> {
    return super.SeekLast(dailyViewReport);
  }

  override SeekByValue(value: string = ''): Observable<DailyViewReport[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
