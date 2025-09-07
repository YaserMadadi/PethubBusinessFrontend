

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { BusinessReview, BusinessReviewBuilder } from '.';

import { BusinessService } from '../business';
import { UserProfileService } from '../userProfile';


@Injectable({ providedIn: 'root' })
export class BusinessReviewService extends Service<BusinessReview> implements IService<BusinessReview> {

  constructor(){
    super(BusinessReview.Info, inject(BusinessReviewBuilder));
  }

  public businessService: BusinessService = inject(BusinessService);

	public userProfileService: UserProfileService = inject(UserProfileService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<BusinessReview> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<BusinessReview[]> {
    return super.RetrieveAll();
  }

  override Save(businessReview: BusinessReview): Observable<BusinessReview> {
    if (!BusinessReview.Validate(businessReview)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(businessReview);
    }
    return super.Save(businessReview);
  }

  override SaveAttached(businessReview: BusinessReview): Observable<BusinessReview> {
    if (!BusinessReview.Validate(businessReview)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(businessReview);
    }
    return super.SaveAttached(businessReview);
  }

  override SaveCollection(businessReviewList: BusinessReview[]): Observable<Result> {
    return super.SaveCollection(businessReviewList);
  }

  override Delete(businessReview: BusinessReview): Observable<boolean> {
    return super.Delete(businessReview);
  }

  override Seek(businessReview: BusinessReview = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<BusinessReview[]> {
    return super.Seek(businessReview); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(businessReview: BusinessReview): Observable<BusinessReview> {
    return super.SeekLast(businessReview);
  }

  override SeekByValue(value: string = ''): Observable<BusinessReview[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
