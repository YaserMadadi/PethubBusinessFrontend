
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { BusinessOwnerProfile, BusinessOwnerProfileServiceCollection } from '../../businessOwnerProfile';
import { BusinessVerificationCode, BusinessVerificationCodeBuilder } from '../../businessVerificationCode';
import { BusinessVerificationCodeEditUI } from '../../businessVerificationCode/edit/businessVerificationCode.edit'
import { BusinessVerificationCodeDeleteUI } from '../../businessVerificationCode/delete/businessVerificationCode.delete'
import { VerificationType, VerificationTypeService } from '../../verificationType';



@Component({
  selector: 'core-businessOwnerProfile-businessVerificationCode-detail',
  templateUrl: './businessOwnerProfile-businessVerificationCode.detail.html',
  styleUrls: ['./businessOwnerProfile-businessVerificationCode.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    LookupComponent,
    BusinessVerificationCodeEditUI,        
    BusinessVerificationCodeDeleteUI,
  ]
}) 
export class BusinessOwnerProfile_BusinessVerificationCode_DetailUI extends DetailUI<BusinessOwnerProfile, BusinessVerificationCode> {

  constructor(private serviceCollection: BusinessOwnerProfileServiceCollection = inject(BusinessOwnerProfileServiceCollection)) {
    super(serviceCollection.CollectionOfBusinessVerificationCode.bind(serviceCollection), inject(BusinessVerificationCodeBuilder));
    this.currentInstance = new BusinessVerificationCode();
  }

  @Input()
  public set businessOwnerProfile(value: BusinessOwnerProfile) {
    this.masterInstance = { ...value };
    //this.currentInstance.businessOwnerProfile = { ...value };
    this.sourceInstance.businessOwnerProfile = { ...value };
  }

  public verificationTypeLinker: ForeignkeyLinker<VerificationType> = new ForeignkeyLinker<VerificationType>(inject(VerificationTypeService), false);

}
