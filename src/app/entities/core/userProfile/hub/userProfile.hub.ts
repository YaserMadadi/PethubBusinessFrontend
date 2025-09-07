

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { UserProfile, UserProfileService } from '..';
import { UserProfileEditUI } from '../edit/userProfile.edit'
import { UserProfileDeleteUI } from '../delete/userProfile.delete'
import { Gender } from '../../gender';
import { BusinessReview } from '../../businessReview';
import { BusinessReviewEditUI } from '../../businessReview/edit/businessReview.edit';
import { UserMessage } from '../../userMessage';
import { UserMessageEditUI } from '../../userMessage/edit/userMessage.edit';



@Component({
  selector: 'core-userProfile-index',
  templateUrl: './userProfile.hub.html',
  styleUrls: ['./userProfile.hub.scss'],
  providers: [UserProfileService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    UserProfileEditUI,
    UserProfileDeleteUI,
    LookupComponent,
		BusinessReviewEditUI,
		UserMessageEditUI,
  ]
})
export class UserProfileHubUI extends HubUI<UserProfile> implements IHubUI<UserProfile> {

  constructor(public override service: UserProfileService = inject(UserProfileService)) {
    super(service);
    this.genderLinker = new ForeignkeyLinker<Gender>(this.service.genderService, true);

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  بازخورد بیزینس', () => this.onAddBusinessReview()),
			new DropdownMenuItem('افزودن  پیام', () => this.onAddUserMessage()),];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  جنسیت', () => this.navigateToUrl('/core/gender')),
		];
  }

  public genderLinker: ForeignkeyLinker<Gender>;

  
  @ViewChild('businessReviewEditUI')
  public businessReviewEditUI!: BusinessReviewEditUI;

  onAddBusinessReview() {
    let businessReview = new BusinessReview();
    businessReview.userProfile = this.currentInstance;
    this.businessReviewEditUI.Show(businessReview);
  }


	
  @ViewChild('userMessageEditUI')
  public userMessageEditUI!: UserMessageEditUI;

  onAddUserMessage() {
    let userMessage = new UserMessage();
    userMessage.userProfile = this.currentInstance;
    this.userMessageEditUI.Show(userMessage);
  }


}
