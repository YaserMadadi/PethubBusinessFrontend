

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { BusinessKeyword, BusinessKeywordBuilder } from '.';

import { BusinessService } from '../business';


@Injectable({ providedIn: 'root' })
export class BusinessKeywordService extends Service<BusinessKeyword> implements IService<BusinessKeyword> {

  constructor(){
    super(BusinessKeyword.Info, inject(BusinessKeywordBuilder));
  }

  public businessService: BusinessService = inject(BusinessService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<BusinessKeyword> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<BusinessKeyword[]> {
    return super.RetrieveAll();
  }

  override Save(businessKeyword: BusinessKeyword): Observable<BusinessKeyword> {
    if (!BusinessKeyword.Validate(businessKeyword)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(businessKeyword);
    }
    return super.Save(businessKeyword);
  }

  override SaveAttached(businessKeyword: BusinessKeyword): Observable<BusinessKeyword> {
    if (!BusinessKeyword.Validate(businessKeyword)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(businessKeyword);
    }
    return super.SaveAttached(businessKeyword);
  }

  override SaveCollection(businessKeywordList: BusinessKeyword[]): Observable<Result> {
    return super.SaveCollection(businessKeywordList);
  }

  override Delete(businessKeyword: BusinessKeyword): Observable<boolean> {
    return super.Delete(businessKeyword);
  }

  override Seek(businessKeyword: BusinessKeyword = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<BusinessKeyword[]> {
    return super.Seek(businessKeyword); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(businessKeyword: BusinessKeyword): Observable<BusinessKeyword> {
    return super.SeekLast(businessKeyword);
  }

  override SeekByValue(value: string = ''): Observable<BusinessKeyword[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
