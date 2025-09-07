

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { BusinessVerificationCode, BusinessVerificationCodeService } from '..';
import { BusinessOwnerProfile } from '../../businessOwnerProfile';
import { VerificationType } from '../../verificationType';



@Component({
  selector: 'core-businessVerificationCode-edit',
  templateUrl: './businessVerificationCode.edit.html',
  styleUrls: ['./businessVerificationCode.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class BusinessVerificationCodeEditUI extends EditUI<BusinessVerificationCode> {
    
  constructor(public override service: BusinessVerificationCodeService = inject(BusinessVerificationCodeService )) {
    super(service); 
    this.businessOwnerProfileLinker = new ForeignkeyLinker<BusinessOwnerProfile>(this.service.businessOwnerProfileService, true);
		this.verificationTypeLinker = new ForeignkeyLinker<VerificationType>(this.service.verificationTypeService, false);
  }

  @Input() 
  set businessOwnerProfileLocked(value: boolean) {
    this.businessOwnerProfileLinker.locked = value;
  }

	@Input() 
  set verificationTypeLocked(value: boolean) {
    this.verificationTypeLinker.locked = value;
  }

  public businessOwnerProfileLinker: ForeignkeyLinker<BusinessOwnerProfile>;

	public verificationTypeLinker: ForeignkeyLinker<VerificationType>;

}
