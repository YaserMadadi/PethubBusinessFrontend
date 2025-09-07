

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { AdvertismentImage, AdvertismentImageBuilder } from '.';

import { AdvertisementService } from '../advertisement';


@Injectable({ providedIn: 'root' })
export class AdvertismentImageService extends Service<AdvertismentImage> implements IService<AdvertismentImage> {

  constructor(){
    super(AdvertismentImage.Info, inject(AdvertismentImageBuilder));
  }

  public advertisementService: AdvertisementService = inject(AdvertisementService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<AdvertismentImage> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<AdvertismentImage[]> {
    return super.RetrieveAll();
  }

  override Save(advertismentImage: AdvertismentImage): Observable<AdvertismentImage> {
    if (!AdvertismentImage.Validate(advertismentImage)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(advertismentImage);
    }
    return super.Save(advertismentImage);
  }

  override SaveAttached(advertismentImage: AdvertismentImage): Observable<AdvertismentImage> {
    if (!AdvertismentImage.Validate(advertismentImage)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(advertismentImage);
    }
    return super.SaveAttached(advertismentImage);
  }

  override SaveCollection(advertismentImageList: AdvertismentImage[]): Observable<Result> {
    return super.SaveCollection(advertismentImageList);
  }

  override Delete(advertismentImage: AdvertismentImage): Observable<boolean> {
    return super.Delete(advertismentImage);
  }

  override Seek(advertismentImage: AdvertismentImage = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<AdvertismentImage[]> {
    return super.Seek(advertismentImage); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(advertismentImage: AdvertismentImage): Observable<AdvertismentImage> {
    return super.SeekLast(advertismentImage);
  }

  override SeekByValue(value: string = ''): Observable<AdvertismentImage[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
