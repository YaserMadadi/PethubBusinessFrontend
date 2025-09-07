

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { VerificationType, VerificationTypeService } from '..';
import { VerificationTypeEditUI } from '../edit/verificationType.edit'
import { VerificationTypeDeleteUI } from '../delete/verificationType.delete'
import { BusinessVerificationCode } from '../../businessVerificationCode';
import { BusinessVerificationCodeEditUI } from '../../businessVerificationCode/edit/businessVerificationCode.edit';



@Component({
  selector: 'core-verificationType-index',
  templateUrl: './verificationType.hub.html',
  styleUrls: ['./verificationType.hub.scss'],
  providers: [VerificationTypeService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    VerificationTypeEditUI,
    VerificationTypeDeleteUI,
    BusinessVerificationCodeEditUI,
  ]
})
export class VerificationTypeHubUI extends HubUI<VerificationType> implements IHubUI<VerificationType> {

  constructor(public override service: VerificationTypeService = inject(VerificationTypeService)) {
    super(service);
    

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  Business Verification Code', () => this.onAddBusinessVerificationCode()),];

    this.linkedEntityItems = [
		];
  }

  

  
  @ViewChild('businessVerificationCodeEditUI')
  public businessVerificationCodeEditUI!: BusinessVerificationCodeEditUI;

  onAddBusinessVerificationCode() {
    let businessVerificationCode = new BusinessVerificationCode();
    businessVerificationCode.verificationType = this.currentInstance;
    this.businessVerificationCodeEditUI.Show(businessVerificationCode);
  }


}
