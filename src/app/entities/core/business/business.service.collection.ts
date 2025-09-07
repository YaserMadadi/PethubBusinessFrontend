
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { Business } from '.';
import { Advertisement, AdvertisementBuilder } from '../advertisement';
import { BusinessActiveTime, BusinessActiveTimeBuilder } from '../businessActiveTime';
import { BusinessBranch, BusinessBranchBuilder } from '../businessBranch';
import { BusinessContact, BusinessContactBuilder } from '../businessContact';
import { BusinessImage, BusinessImageBuilder } from '../businessImage';
import { BusinessKeyword, BusinessKeywordBuilder } from '../businessKeyword';
import { BusinessReview, BusinessReviewBuilder } from '../businessReview';
import { BusinessView, BusinessViewBuilder } from '../businessView';
import { DailyViewReport, DailyViewReportBuilder } from '../dailyViewReport';
import { Testimonial, TestimonialBuilder } from '../testimonial';


@Injectable({ providedIn: 'root' })
export class BusinessServiceCollection extends ServiceCollection<Business> implements IServiceCollection<Business> {

  constructor() {
    super(inject(API_Operation<Business>));
  }

  //#region CollectionMethods

  CollectionOfAdvertisement(business_id: number, advertisement: Advertisement = AdvertisementBuilder.BuildSeekInstance()): Observable<Advertisement[]> {
    return super.CollectionOf<Advertisement>(new Business(business_id), advertisement);
  }

  CollectionOfBusinessActiveTime(business_id: number, businessActiveTime: BusinessActiveTime = BusinessActiveTimeBuilder.BuildSeekInstance()): Observable<BusinessActiveTime[]> {
    return super.CollectionOf<BusinessActiveTime>(new Business(business_id), businessActiveTime);
  }

  CollectionOfBusinessBranch(business_id: number, businessBranch: BusinessBranch = BusinessBranchBuilder.BuildSeekInstance()): Observable<BusinessBranch[]> {
    return super.CollectionOf<BusinessBranch>(new Business(business_id), businessBranch);
  }

  CollectionOfBusinessContact(business_id: number, businessContact: BusinessContact = BusinessContactBuilder.BuildSeekInstance()): Observable<BusinessContact[]> {
    return super.CollectionOf<BusinessContact>(new Business(business_id), businessContact);
  }

  CollectionOfBusinessImage(business_id: number, businessImage: BusinessImage = BusinessImageBuilder.BuildSeekInstance()): Observable<BusinessImage[]> {
    return super.CollectionOf<BusinessImage>(new Business(business_id), businessImage);
  }

  CollectionOfBusinessKeyword(business_id: number, businessKeyword: BusinessKeyword = BusinessKeywordBuilder.BuildSeekInstance()): Observable<BusinessKeyword[]> {
    return super.CollectionOf<BusinessKeyword>(new Business(business_id), businessKeyword);
  }

  CollectionOfBusinessReview(business_id: number, businessReview: BusinessReview = BusinessReviewBuilder.BuildSeekInstance()): Observable<BusinessReview[]> {
    return super.CollectionOf<BusinessReview>(new Business(business_id), businessReview);
  }

  CollectionOfBusinessView(business_id: number, businessView: BusinessView = BusinessViewBuilder.BuildSeekInstance()): Observable<BusinessView[]> {
    return super.CollectionOf<BusinessView>(new Business(business_id), businessView);
  }

  CollectionOfDailyViewReport(business_id: number, dailyViewReport: DailyViewReport = DailyViewReportBuilder.BuildSeekInstance()): Observable<DailyViewReport[]> {
    return super.CollectionOf<DailyViewReport>(new Business(business_id), dailyViewReport);
  }

  CollectionOfTestimonial(business_id: number, testimonial: Testimonial = TestimonialBuilder.BuildSeekInstance()): Observable<Testimonial[]> {
    return super.CollectionOf<Testimonial>(new Business(business_id), testimonial);
  }

	//#endregion
}
