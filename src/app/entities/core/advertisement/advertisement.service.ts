

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { Advertisement, AdvertisementBuilder } from '.';

import { BusinessService } from '../business';


@Injectable({ providedIn: 'root' })
export class AdvertisementService extends Service<Advertisement> implements IService<Advertisement> {

  constructor(){
    super(Advertisement.Info, inject(AdvertisementBuilder));
  }

  public businessService: BusinessService = inject(BusinessService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<Advertisement> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<Advertisement[]> {
    return super.RetrieveAll();
  }

  override Save(advertisement: Advertisement): Observable<Advertisement> {
    if (!Advertisement.Validate(advertisement)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(advertisement);
    }
    return super.Save(advertisement);
  }

  override SaveAttached(advertisement: Advertisement): Observable<Advertisement> {
    if (!Advertisement.Validate(advertisement)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(advertisement);
    }
    return super.SaveAttached(advertisement);
  }

  override SaveCollection(advertisementList: Advertisement[]): Observable<Result> {
    return super.SaveCollection(advertisementList);
  }

  override Delete(advertisement: Advertisement): Observable<boolean> {
    return super.Delete(advertisement);
  }

  override Seek(advertisement: Advertisement = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<Advertisement[]> {
    return super.Seek(advertisement); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(advertisement: Advertisement): Observable<Advertisement> {
    return super.SeekLast(advertisement);
  }

  override SeekByValue(value: string = ''): Observable<Advertisement[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
