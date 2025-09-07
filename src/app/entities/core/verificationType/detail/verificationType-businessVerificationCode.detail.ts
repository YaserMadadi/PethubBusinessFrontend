
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { VerificationType, VerificationTypeServiceCollection } from '../../verificationType';
import { BusinessVerificationCode, BusinessVerificationCodeBuilder } from '../../businessVerificationCode';
import { BusinessVerificationCodeEditUI } from '../../businessVerificationCode/edit/businessVerificationCode.edit'
import { BusinessVerificationCodeDeleteUI } from '../../businessVerificationCode/delete/businessVerificationCode.delete'
import { BusinessOwnerProfile, BusinessOwnerProfileService } from '../../businessOwnerProfile';



@Component({
  selector: 'core-verificationType-businessVerificationCode-detail',
  templateUrl: './verificationType-businessVerificationCode.detail.html',
  styleUrls: ['./verificationType-businessVerificationCode.detail.scss'],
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
export class VerificationType_BusinessVerificationCode_DetailUI extends DetailUI<VerificationType, BusinessVerificationCode> {

  constructor(private serviceCollection: VerificationTypeServiceCollection = inject(VerificationTypeServiceCollection)) {
    super(serviceCollection.CollectionOfBusinessVerificationCode.bind(serviceCollection), inject(BusinessVerificationCodeBuilder));
    this.currentInstance = new BusinessVerificationCode();
  }

  @Input()
  public set verificationType(value: VerificationType) {
    this.masterInstance = { ...value };
    //this.currentInstance.verificationType = { ...value };
    this.sourceInstance.verificationType = { ...value };
  }

  public businessOwnerProfileLinker: ForeignkeyLinker<BusinessOwnerProfile> = new ForeignkeyLinker<BusinessOwnerProfile>(inject(BusinessOwnerProfileService), true);

}
