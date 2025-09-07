

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { DeleteUI, IDeleteUI } from '../../../../../core/ui/baseUI';
import { DeleteButtons, Presenter } from '../../../../../core/ui/components';

import { DailyViewReport, DailyViewReportService } from '..';


@Component({
  selector: 'core-dailyViewReport-delete',
  templateUrl: './dailyViewReport.delete.html',
  styleUrls: ['./dailyViewReport.delete.scss'],
  imports: [
    AppModalComponent,
    CommonModule,
    DeleteButtons,
    SHARED_PIPES,
    FormsModule,
    Presenter,
  ]
})
export class DailyViewReportDeleteUI extends DeleteUI<DailyViewReport> implements IDeleteUI<DailyViewReport> {

  constructor() {
    super(inject(DailyViewReportService));
  }

}
