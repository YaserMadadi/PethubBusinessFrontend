

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { DailyViewReport, DailyViewReportService } from '..';
import { Business } from '../../business';



@Component({
  selector: 'core-dailyViewReport-edit',
  templateUrl: './dailyViewReport.edit.html',
  styleUrls: ['./dailyViewReport.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class DailyViewReportEditUI extends EditUI<DailyViewReport> {
    
  constructor(public override service: DailyViewReportService = inject(DailyViewReportService )) {
    super(service); 
    this.businessLinker = new ForeignkeyLinker<Business>(this.service.businessService, true);
  }

  @Input() 
  set businessLocked(value: boolean) {
    this.businessLinker.locked = value;
  }

  public businessLinker: ForeignkeyLinker<Business>;

}
