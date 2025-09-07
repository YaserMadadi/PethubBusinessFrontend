

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { BusinessImage, BusinessImageService } from '..';
import { BusinessImageEditUI } from '../edit/businessImage.edit'
import { BusinessImageDeleteUI } from '../delete/businessImage.delete'
import { Business } from '../../business';



@Component({
  selector: 'core-businessImage-index',
  templateUrl: './businessImage.hub.html',
  styleUrls: ['./businessImage.hub.scss'],
  providers: [BusinessImageService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    BusinessImageEditUI,
    BusinessImageDeleteUI,
    LookupComponent,
  ]
})
export class BusinessImageHubUI extends HubUI<BusinessImage> implements IHubUI<BusinessImage> {

  constructor(public override service: BusinessImageService = inject(BusinessImageService)) {
    super(service);
    this.businessLinker = new ForeignkeyLinker<Business>(this.service.businessService, true);

    this.quickAddItems = [];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  بیزینس', () => this.navigateToUrl('/core/business')),
		];
  }

  public businessLinker: ForeignkeyLinker<Business>;

  

}
