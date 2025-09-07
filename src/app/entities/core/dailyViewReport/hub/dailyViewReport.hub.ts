

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { DailyViewReport, DailyViewReportService } from '..';
import { DailyViewReportEditUI } from '../edit/dailyViewReport.edit'
import { DailyViewReportDeleteUI } from '../delete/dailyViewReport.delete'
import { Business } from '../../business';



@Component({
  selector: 'core-dailyViewReport-index',
  templateUrl: './dailyViewReport.hub.html',
  styleUrls: ['./dailyViewReport.hub.scss'],
  providers: [DailyViewReportService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    DailyViewReportEditUI,
    DailyViewReportDeleteUI,
    LookupComponent,
  ]
})
export class DailyViewReportHubUI extends HubUI<DailyViewReport> implements IHubUI<DailyViewReport> {

  constructor(public override service: DailyViewReportService = inject(DailyViewReportService)) {
    super(service);
    this.businessLinker = new ForeignkeyLinker<Business>(this.service.businessService, true);

    this.quickAddItems = [];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  بیزینس', () => this.navigateToUrl('/core/business')),
		];
  }

  public businessLinker: ForeignkeyLinker<Business>;

  

}
