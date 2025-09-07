

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { BusinessActiveTime, BusinessActiveTimeService } from '..';
import { BusinessActiveTimeEditUI } from '../edit/businessActiveTime.edit'
import { BusinessActiveTimeDeleteUI } from '../delete/businessActiveTime.delete'
import { Business } from '../../business';
import { WeekDay } from '../../weekDay';



@Component({
  selector: 'core-businessActiveTime-index',
  templateUrl: './businessActiveTime.hub.html',
  styleUrls: ['./businessActiveTime.hub.scss'],
  providers: [BusinessActiveTimeService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    BusinessActiveTimeEditUI,
    BusinessActiveTimeDeleteUI,
    LookupComponent,
  ]
})
export class BusinessActiveTimeHubUI extends HubUI<BusinessActiveTime> implements IHubUI<BusinessActiveTime> {

  constructor(public override service: BusinessActiveTimeService = inject(BusinessActiveTimeService)) {
    super(service);
    this.businessLinker = new ForeignkeyLinker<Business>(this.service.businessService, true);
		this.weekDayLinker = new ForeignkeyLinker<WeekDay>(this.service.weekDayService, true);

    this.quickAddItems = [];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  بیزینس', () => this.navigateToUrl('/core/business')),
			new DropdownMenuItem('مدیریت  Week Day', () => this.navigateToUrl('/core/weekDay')),
		];
  }

  public businessLinker: ForeignkeyLinker<Business>;

	public weekDayLinker: ForeignkeyLinker<WeekDay>;

  

}
