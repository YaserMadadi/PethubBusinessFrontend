

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { BusinessKeyword, BusinessKeywordService } from '..';
import { BusinessKeywordEditUI } from '../edit/businessKeyword.edit'
import { BusinessKeywordDeleteUI } from '../delete/businessKeyword.delete'
import { Business } from '../../business';



@Component({
  selector: 'core-businessKeyword-index',
  templateUrl: './businessKeyword.hub.html',
  styleUrls: ['./businessKeyword.hub.scss'],
  providers: [BusinessKeywordService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    BusinessKeywordEditUI,
    BusinessKeywordDeleteUI,
    LookupComponent,
  ]
})
export class BusinessKeywordHubUI extends HubUI<BusinessKeyword> implements IHubUI<BusinessKeyword> {

  constructor(public override service: BusinessKeywordService = inject(BusinessKeywordService)) {
    super(service);
    this.businessLinker = new ForeignkeyLinker<Business>(this.service.businessService, true);

    this.quickAddItems = [];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  بیزینس', () => this.navigateToUrl('/core/business')),
		];
  }

  public businessLinker: ForeignkeyLinker<Business>;

  

}
