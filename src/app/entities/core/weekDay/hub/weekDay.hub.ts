

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { WeekDay, WeekDayService } from '..';
import { WeekDayEditUI } from '../edit/weekDay.edit'
import { WeekDayDeleteUI } from '../delete/weekDay.delete'
import { BusinessActiveTime } from '../../businessActiveTime';
import { BusinessActiveTimeEditUI } from '../../businessActiveTime/edit/businessActiveTime.edit';



@Component({
  selector: 'core-weekDay-index',
  templateUrl: './weekDay.hub.html',
  styleUrls: ['./weekDay.hub.scss'],
  providers: [WeekDayService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    WeekDayEditUI,
    WeekDayDeleteUI,
    BusinessActiveTimeEditUI,
  ]
})
export class WeekDayHubUI extends HubUI<WeekDay> implements IHubUI<WeekDay> {

  constructor(public override service: WeekDayService = inject(WeekDayService)) {
    super(service);
    

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  Business Active Time', () => this.onAddBusinessActiveTime()),];

    this.linkedEntityItems = [
		];
  }

  

  
  @ViewChild('businessActiveTimeEditUI')
  public businessActiveTimeEditUI!: BusinessActiveTimeEditUI;

  onAddBusinessActiveTime() {
    let businessActiveTime = new BusinessActiveTime();
    businessActiveTime.weekDay = this.currentInstance;
    this.businessActiveTimeEditUI.Show(businessActiveTime);
  }


}
