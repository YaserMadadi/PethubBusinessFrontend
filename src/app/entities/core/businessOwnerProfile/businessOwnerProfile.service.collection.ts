
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { BusinessOwnerProfile } from '.';
import { Business, BusinessBuilder } from '../business';
import { BusinessOwnerMessage, BusinessOwnerMessageBuilder } from '../businessOwnerMessage';
import { BusinessVerificationCode, BusinessVerificationCodeBuilder } from '../businessVerificationCode';
import { DiscountCredit, DiscountCreditBuilder } from '../../trade/discountCredit';


@Injectable({ providedIn: 'root' })
export class BusinessOwnerProfileServiceCollection extends ServiceCollection<BusinessOwnerProfile> implements IServiceCollection<BusinessOwnerProfile> {

  constructor() {
    super(inject(API_Operation<BusinessOwnerProfile>));
  }

  //#region CollectionMethods

  CollectionOfBusiness(businessOwnerProfile_id: number, business: Business = BusinessBuilder.BuildSeekInstance()): Observable<Business[]> {
    return super.CollectionOf<Business>(new BusinessOwnerProfile(businessOwnerProfile_id), business);
  }

  CollectionOfBusinessOwnerMessage(businessOwnerProfile_id: number, businessOwnerMessage: BusinessOwnerMessage = BusinessOwnerMessageBuilder.BuildSeekInstance()): Observable<BusinessOwnerMessage[]> {
    return super.CollectionOf<BusinessOwnerMessage>(new BusinessOwnerProfile(businessOwnerProfile_id), businessOwnerMessage);
  }

  CollectionOfBusinessVerificationCode(businessOwnerProfile_id: number, businessVerificationCode: BusinessVerificationCode = BusinessVerificationCodeBuilder.BuildSeekInstance()): Observable<BusinessVerificationCode[]> {
    return super.CollectionOf<BusinessVerificationCode>(new BusinessOwnerProfile(businessOwnerProfile_id), businessVerificationCode);
  }

  CollectionOfDiscountCredit(businessOwnerProfile_id: number, discountCredit: DiscountCredit = DiscountCreditBuilder.BuildSeekInstance()): Observable<DiscountCredit[]> {
    return super.CollectionOf<DiscountCredit>(new BusinessOwnerProfile(businessOwnerProfile_id), discountCredit);
  }

	//#endregion
}
