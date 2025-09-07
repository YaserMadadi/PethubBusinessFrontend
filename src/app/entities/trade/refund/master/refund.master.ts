import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { Refund, RefundService } from '..';



@Component({
  selector: 'trade-refund-master',
  templateUrl: './refund.master.html',
  styleUrls: ['./refund.master.scss'],
  providers: [
    RefundService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //RefundEditUI,        
    //RefundDeleteUI,
    // No Item...
  ]
})
export class RefundMasterUI extends MasterUI<Refund> implements IMasterUI<Refund> {

  constructor() {
    super(inject(RefundService))
  }


}
