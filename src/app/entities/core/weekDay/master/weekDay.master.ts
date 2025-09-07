import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { WeekDay, WeekDayService } from '..';
import { WeekDay_BusinessActiveTime_DetailUI } from '../detail/weekDay-businessActiveTime.detail';



@Component({
  selector: 'core-weekDay-master',
  templateUrl: './weekDay.master.html',
  styleUrls: ['./weekDay.master.scss'],
  providers: [
    WeekDayService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //WeekDayEditUI,        
    //WeekDayDeleteUI,
    WeekDay_BusinessActiveTime_DetailUI
  ]
})
export class WeekDayMasterUI extends MasterUI<WeekDay> implements IMasterUI<WeekDay> {

  constructor() {
    super(inject(WeekDayService))
  }


}
