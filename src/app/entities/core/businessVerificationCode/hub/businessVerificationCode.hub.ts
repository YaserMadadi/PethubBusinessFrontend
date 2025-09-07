

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { BusinessVerificationCode, BusinessVerificationCodeService } from '..';
import { BusinessVerificationCodeEditUI } from '../edit/businessVerificationCode.edit'
import { BusinessVerificationCodeDeleteUI } from '../delete/businessVerificationCode.delete'
import { BusinessOwnerProfile } from '../../businessOwnerProfile';
import { VerificationType } from '../../verificationType';



@Component({
  selector: 'core-businessVerificationCode-index',
  templateUrl: './businessVerificationCode.hub.html',
  styleUrls: ['./businessVerificationCode.hub.scss'],
  providers: [BusinessVerificationCodeService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    BusinessVerificationCodeEditUI,
    BusinessVerificationCodeDeleteUI,
    LookupComponent,
  ]
})
export class BusinessVerificationCodeHubUI extends HubUI<BusinessVerificationCode> implements IHubUI<BusinessVerificationCode> {

  constructor(public override service: BusinessVerificationCodeService = inject(BusinessVerificationCodeService)) {
    super(service);
    this.businessOwnerProfileLinker = new ForeignkeyLinker<BusinessOwnerProfile>(this.service.businessOwnerProfileService, true);
		this.verificationTypeLinker = new ForeignkeyLinker<VerificationType>(this.service.verificationTypeService, false);

    this.quickAddItems = [];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  پروفایل صاحب بیزینس', () => this.navigateToUrl('/core/businessOwnerProfile')),
			new DropdownMenuItem('مدیریت  انواع تایید', () => this.navigateToUrl('/core/verificationType')),
		];
  }

  public businessOwnerProfileLinker: ForeignkeyLinker<BusinessOwnerProfile>;

	public verificationTypeLinker: ForeignkeyLinker<VerificationType>;

  

}
