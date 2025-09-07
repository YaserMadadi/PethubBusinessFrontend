import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { Duration, DurationService } from '..';
import { Duration_Plan_DetailUI } from '../detail/duration-plan.detail';



@Component({
  selector: 'core-duration-master',
  templateUrl: './duration.master.html',
  styleUrls: ['./duration.master.scss'],
  providers: [
    DurationService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //DurationEditUI,        
    //DurationDeleteUI,
    Duration_Plan_DetailUI
  ]
})
export class DurationMasterUI extends MasterUI<Duration> implements IMasterUI<Duration> {

  constructor() {
    super(inject(DurationService))
  }


}
