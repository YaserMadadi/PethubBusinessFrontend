

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { BusinessView, BusinessViewBuilder } from '.';

import { BusinessService } from '../business';


@Injectable({ providedIn: 'root' })
export class BusinessViewService extends Service<BusinessView> implements IService<BusinessView> {

  constructor(){
    super(BusinessView.Info, inject(BusinessViewBuilder));
  }

  public businessService: BusinessService = inject(BusinessService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<BusinessView> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<BusinessView[]> {
    return super.RetrieveAll();
  }

  override Save(businessView: BusinessView): Observable<BusinessView> {
    if (!BusinessView.Validate(businessView)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(businessView);
    }
    return super.Save(businessView);
  }

  override SaveAttached(businessView: BusinessView): Observable<BusinessView> {
    if (!BusinessView.Validate(businessView)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(businessView);
    }
    return super.SaveAttached(businessView);
  }

  override SaveCollection(businessViewList: BusinessView[]): Observable<Result> {
    return super.SaveCollection(businessViewList);
  }

  override Delete(businessView: BusinessView): Observable<boolean> {
    return super.Delete(businessView);
  }

  override Seek(businessView: BusinessView = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<BusinessView[]> {
    return super.Seek(businessView); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(businessView: BusinessView): Observable<BusinessView> {
    return super.SeekLast(businessView);
  }

  override SeekByValue(value: string = ''): Observable<BusinessView[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
