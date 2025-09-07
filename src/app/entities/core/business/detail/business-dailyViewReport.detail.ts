
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Business, BusinessServiceCollection } from '../../business';
import { DailyViewReport, DailyViewReportBuilder } from '../../dailyViewReport';
import { DailyViewReportEditUI } from '../../dailyViewReport/edit/dailyViewReport.edit'
import { DailyViewReportDeleteUI } from '../../dailyViewReport/delete/dailyViewReport.delete'



@Component({
  selector: 'core-business-dailyViewReport-detail',
  templateUrl: './business-dailyViewReport.detail.html',
  styleUrls: ['./business-dailyViewReport.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    
    DailyViewReportEditUI,        
    DailyViewReportDeleteUI,
  ]
}) 
export class Business_DailyViewReport_DetailUI extends DetailUI<Business, DailyViewReport> {

  constructor(private serviceCollection: BusinessServiceCollection = inject(BusinessServiceCollection)) {
    super(serviceCollection.CollectionOfDailyViewReport.bind(serviceCollection), inject(DailyViewReportBuilder));
    this.currentInstance = new DailyViewReport();
  }

  @Input()
  public set business(value: Business) {
    this.masterInstance = { ...value };
    //this.currentInstance.business = { ...value };
    this.sourceInstance.business = { ...value };
  }

  

}
