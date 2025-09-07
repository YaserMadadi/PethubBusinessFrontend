import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { DailyViewReport, DailyViewReportService } from '..';



@Component({
  selector: 'core-dailyViewReport-master',
  templateUrl: './dailyViewReport.master.html',
  styleUrls: ['./dailyViewReport.master.scss'],
  providers: [
    DailyViewReportService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //DailyViewReportEditUI,        
    //DailyViewReportDeleteUI,
    // No Item...
  ]
})
export class DailyViewReportMasterUI extends MasterUI<DailyViewReport> implements IMasterUI<DailyViewReport> {

  constructor() {
    super(inject(DailyViewReportService))
  }


}
