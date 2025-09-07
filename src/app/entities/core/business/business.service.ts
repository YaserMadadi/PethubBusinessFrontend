

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { Business, BusinessBuilder } from '.';

import { BusinessOwnerProfileService } from '../businessOwnerProfile';
import { CityService } from '../city';
import { IndustryService } from '../industry';


@Injectable({ providedIn: 'root' })
export class BusinessService extends Service<Business> implements IService<Business> {

  constructor(){
    super(Business.Info, inject(BusinessBuilder));
  }

  public businessOwnerProfileService: BusinessOwnerProfileService = inject(BusinessOwnerProfileService);

	public cityService: CityService = inject(CityService);

	public industryService: IndustryService = inject(IndustryService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<Business> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<Business[]> {
    return super.RetrieveAll();
  }

  override Save(business: Business): Observable<Business> {
    if (!Business.Validate(business)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(business);
    }
    return super.Save(business);
  }

  override SaveAttached(business: Business): Observable<Business> {
    if (!Business.Validate(business)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(business);
    }
    return super.SaveAttached(business);
  }

  override SaveCollection(businessList: Business[]): Observable<Result> {
    return super.SaveCollection(businessList);
  }

  override Delete(business: Business): Observable<boolean> {
    return super.Delete(business);
  }

  override Seek(business: Business = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<Business[]> {
    return super.Seek(business); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(business: Business): Observable<Business> {
    return super.SeekLast(business);
  }

  override SeekByValue(value: string = ''): Observable<Business[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
