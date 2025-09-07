

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { Industry, IndustryBuilder } from '.';

import { SubCategoryService } from '../subCategory';


@Injectable({ providedIn: 'root' })
export class IndustryService extends Service<Industry> implements IService<Industry> {

  constructor(){
    super(Industry.Info, inject(IndustryBuilder));
  }

  public subCategoryService: SubCategoryService = inject(SubCategoryService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<Industry> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<Industry[]> {
    return super.RetrieveAll();
  }

  override Save(industry: Industry): Observable<Industry> {
    if (!Industry.Validate(industry)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(industry);
    }
    return super.Save(industry);
  }

  override SaveAttached(industry: Industry): Observable<Industry> {
    if (!Industry.Validate(industry)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(industry);
    }
    return super.SaveAttached(industry);
  }

  override SaveCollection(industryList: Industry[]): Observable<Result> {
    return super.SaveCollection(industryList);
  }

  override Delete(industry: Industry): Observable<boolean> {
    return super.Delete(industry);
  }

  override Seek(industry: Industry = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<Industry[]> {
    return super.Seek(industry); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(industry: Industry): Observable<Industry> {
    return super.SeekLast(industry);
  }

  override SeekByValue(value: string = ''): Observable<Industry[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
