

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { BusinessOwnerProfile, BusinessOwnerProfileService } from '..';
import { BusinessOwnerProfileEditUI } from '../edit/businessOwnerProfile.edit'
import { BusinessOwnerProfileDeleteUI } from '../delete/businessOwnerProfile.delete'
import { Gender } from '../../gender';
import { UserCredential } from '../../../app/userCredential';
import { Business } from '../../business';
import { BusinessEditUI } from '../../business/edit/business.edit';
import { BusinessOwnerMessage } from '../../businessOwnerMessage';
import { BusinessOwnerMessageEditUI } from '../../businessOwnerMessage/edit/businessOwnerMessage.edit';
import { BusinessVerificationCode } from '../../businessVerificationCode';
import { BusinessVerificationCodeEditUI } from '../../businessVerificationCode/edit/businessVerificationCode.edit';
import { DiscountCredit } from '../../../trade/discountCredit';
import { DiscountCreditEditUI } from '../../../trade/discountCredit/edit/discountCredit.edit';



@Component({
  selector: 'core-businessOwnerProfile-index',
  templateUrl: './businessOwnerProfile.hub.html',
  styleUrls: ['./businessOwnerProfile.hub.scss'],
  providers: [BusinessOwnerProfileService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    BusinessOwnerProfileEditUI,
    BusinessOwnerProfileDeleteUI,
    LookupComponent,
		BusinessEditUI,
		BusinessOwnerMessageEditUI,
		BusinessVerificationCodeEditUI,
		DiscountCreditEditUI,
  ]
})
export class BusinessOwnerProfileHubUI extends HubUI<BusinessOwnerProfile> implements IHubUI<BusinessOwnerProfile> {

  constructor(public override service: BusinessOwnerProfileService = inject(BusinessOwnerProfileService)) {
    super(service);
    this.genderLinker = new ForeignkeyLinker<Gender>(this.service.genderService, true);
		this.userCredentialLinker = new ForeignkeyLinker<UserCredential>(this.service.userCredentialService, true);

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  بیزینس', () => this.onAddBusiness()),
			new DropdownMenuItem('افزودن  Business Owner Message', () => this.onAddBusinessOwnerMessage()),
			new DropdownMenuItem('افزودن  Business Verification Code', () => this.onAddBusinessVerificationCode()),
			new DropdownMenuItem('افزودن  تخفیفات اختصاص یافته', () => this.onAddDiscountCredit()),];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  جنسیت', () => this.navigateToUrl('/core/gender')),
			new DropdownMenuItem('مدیریت  اطلاعات امنیتی', () => this.navigateToUrl('/app/userCredential')),
		];
  }

  public genderLinker: ForeignkeyLinker<Gender>;

	public userCredentialLinker: ForeignkeyLinker<UserCredential>;

  
  @ViewChild('businessEditUI')
  public businessEditUI!: BusinessEditUI;

  onAddBusiness() {
    let business = new Business();
    business.businessOwnerProfile = this.currentInstance;
    this.businessEditUI.Show(business);
  }


	
  @ViewChild('businessOwnerMessageEditUI')
  public businessOwnerMessageEditUI!: BusinessOwnerMessageEditUI;

  onAddBusinessOwnerMessage() {
    let businessOwnerMessage = new BusinessOwnerMessage();
    businessOwnerMessage.businessOwnerProfile = this.currentInstance;
    this.businessOwnerMessageEditUI.Show(businessOwnerMessage);
  }


	
  @ViewChild('businessVerificationCodeEditUI')
  public businessVerificationCodeEditUI!: BusinessVerificationCodeEditUI;

  onAddBusinessVerificationCode() {
    let businessVerificationCode = new BusinessVerificationCode();
    businessVerificationCode.businessOwnerProfile = this.currentInstance;
    this.businessVerificationCodeEditUI.Show(businessVerificationCode);
  }


	
  @ViewChild('discountCreditEditUI')
  public discountCreditEditUI!: DiscountCreditEditUI;

  onAddDiscountCredit() {
    let discountCredit = new DiscountCredit();
    discountCredit.businessOwnerProfile = this.currentInstance;
    this.discountCreditEditUI.Show(discountCredit);
  }


}
