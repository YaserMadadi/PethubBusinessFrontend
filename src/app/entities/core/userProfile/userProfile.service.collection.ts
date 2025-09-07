
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { UserProfile } from '.';
import { BusinessReview, BusinessReviewBuilder } from '../businessReview';
import { UserMessage, UserMessageBuilder } from '../userMessage';


@Injectable({ providedIn: 'root' })
export class UserProfileServiceCollection extends ServiceCollection<UserProfile> implements IServiceCollection<UserProfile> {

  constructor() {
    super(inject(API_Operation<UserProfile>));
  }

  //#region CollectionMethods

  CollectionOfBusinessReview(userProfile_id: number, businessReview: BusinessReview = BusinessReviewBuilder.BuildSeekInstance()): Observable<BusinessReview[]> {
    return super.CollectionOf<BusinessReview>(new UserProfile(userProfile_id), businessReview);
  }

  CollectionOfUserMessage(userProfile_id: number, userMessage: UserMessage = UserMessageBuilder.BuildSeekInstance()): Observable<UserMessage[]> {
    return super.CollectionOf<UserMessage>(new UserProfile(userProfile_id), userMessage);
  }

	//#endregion
}
