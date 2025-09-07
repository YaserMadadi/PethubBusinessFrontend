import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { UserProfile, UserProfileService } from '..';
import { UserProfile_BusinessReview_DetailUI } from '../detail/userProfile-businessReview.detail';
import { UserProfile_UserMessage_DetailUI } from '../detail/userProfile-userMessage.detail';



@Component({
  selector: 'core-userProfile-master',
  templateUrl: './userProfile.master.html',
  styleUrls: ['./userProfile.master.scss'],
  providers: [
    UserProfileService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //UserProfileEditUI,        
    //UserProfileDeleteUI,
    UserProfile_BusinessReview_DetailUI,
				UserProfile_UserMessage_DetailUI
  ]
})
export class UserProfileMasterUI extends MasterUI<UserProfile> implements IMasterUI<UserProfile> {

  constructor() {
    super(inject(UserProfileService))
  }


}
