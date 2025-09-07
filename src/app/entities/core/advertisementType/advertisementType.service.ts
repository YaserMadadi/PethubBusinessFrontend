

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { AdvertisementType, AdvertisementTypeBuilder } from '.';



@Injectable({ providedIn: 'root' })
export class AdvertisementTypeService extends Service<AdvertisementType> implements IService<AdvertisementType> {

  constructor(){
    super(AdvertisementType.Info, inject(AdvertisementTypeBuilder));
  }

  

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<AdvertisementType> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<AdvertisementType[]> {
    return super.RetrieveAll();
  }

  override Save(advertisementType: AdvertisementType): Observable<AdvertisementType> {
    if (!AdvertisementType.Validate(advertisementType)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(advertisementType);
    }
    return super.Save(advertisementType);
  }

  override SaveAttached(advertisementType: AdvertisementType): Observable<AdvertisementType> {
    if (!AdvertisementType.Validate(advertisementType)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(advertisementType);
    }
    return super.SaveAttached(advertisementType);
  }

  override SaveCollection(advertisementTypeList: AdvertisementType[]): Observable<Result> {
    return super.SaveCollection(advertisementTypeList);
  }

  override Delete(advertisementType: AdvertisementType): Observable<boolean> {
    return super.Delete(advertisementType);
  }

  override Seek(advertisementType: AdvertisementType = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<AdvertisementType[]> {
    return super.Seek(advertisementType); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(advertisementType: AdvertisementType): Observable<AdvertisementType> {
    return super.SeekLast(advertisementType);
  }

  override SeekByValue(value: string = ''): Observable<AdvertisementType[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
