import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { Industry, IndustryService } from '..';
import { Industry_Business_DetailUI } from '../detail/industry-business.detail';
import { Industry_Testimonial_DetailUI } from '../detail/industry-testimonial.detail';



@Component({
  selector: 'core-industry-master',
  templateUrl: './industry.master.html',
  styleUrls: ['./industry.master.scss'],
  providers: [
    IndustryService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //IndustryEditUI,        
    //IndustryDeleteUI,
    Industry_Business_DetailUI,
				Industry_Testimonial_DetailUI
  ]
})
export class IndustryMasterUI extends MasterUI<Industry> implements IMasterUI<Industry> {

  constructor() {
    super(inject(IndustryService))
  }


}
