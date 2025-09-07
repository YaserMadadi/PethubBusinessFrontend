

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { BusinessImage, BusinessImageBuilder } from '.';

import { BusinessService } from '../business';


@Injectable({ providedIn: 'root' })
export class BusinessImageService extends Service<BusinessImage> implements IService<BusinessImage> {

  constructor(){
    super(BusinessImage.Info, inject(BusinessImageBuilder));
  }

  public businessService: BusinessService = inject(BusinessService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<BusinessImage> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<BusinessImage[]> {
    return super.RetrieveAll();
  }

  override Save(businessImage: BusinessImage): Observable<BusinessImage> {
    if (!BusinessImage.Validate(businessImage)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(businessImage);
    }
    return super.Save(businessImage);
  }

  override SaveAttached(businessImage: BusinessImage): Observable<BusinessImage> {
    if (!BusinessImage.Validate(businessImage)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(businessImage);
    }
    return super.SaveAttached(businessImage);
  }

  override SaveCollection(businessImageList: BusinessImage[]): Observable<Result> {
    return super.SaveCollection(businessImageList);
  }

  override Delete(businessImage: BusinessImage): Observable<boolean> {
    return super.Delete(businessImage);
  }

  override Seek(businessImage: BusinessImage = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<BusinessImage[]> {
    return super.Seek(businessImage); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(businessImage: BusinessImage): Observable<BusinessImage> {
    return super.SeekLast(businessImage);
  }

  override SeekByValue(value: string = ''): Observable<BusinessImage[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
