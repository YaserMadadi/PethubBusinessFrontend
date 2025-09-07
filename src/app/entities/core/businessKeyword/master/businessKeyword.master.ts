import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { BusinessKeyword, BusinessKeywordService } from '..';



@Component({
  selector: 'core-businessKeyword-master',
  templateUrl: './businessKeyword.master.html',
  styleUrls: ['./businessKeyword.master.scss'],
  providers: [
    BusinessKeywordService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //BusinessKeywordEditUI,        
    //BusinessKeywordDeleteUI,
    // No Item...
  ]
})
export class BusinessKeywordMasterUI extends MasterUI<BusinessKeyword> implements IMasterUI<BusinessKeyword> {

  constructor() {
    super(inject(BusinessKeywordService))
  }


}
