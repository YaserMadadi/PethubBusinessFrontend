
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { WeekDay, WeekDayServiceCollection } from '../../weekDay';
import { BusinessActiveTime, BusinessActiveTimeBuilder } from '../../businessActiveTime';
import { BusinessActiveTimeEditUI } from '../../businessActiveTime/edit/businessActiveTime.edit'
import { BusinessActiveTimeDeleteUI } from '../../businessActiveTime/delete/businessActiveTime.delete'
import { Business, BusinessService } from '../../business';



@Component({
  selector: 'core-weekDay-businessActiveTime-detail',
  templateUrl: './weekDay-businessActiveTime.detail.html',
  styleUrls: ['./weekDay-businessActiveTime.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    LookupComponent,
    BusinessActiveTimeEditUI,        
    BusinessActiveTimeDeleteUI,
  ]
}) 
export class WeekDay_BusinessActiveTime_DetailUI extends DetailUI<WeekDay, BusinessActiveTime> {

  constructor(private serviceCollection: WeekDayServiceCollection = inject(WeekDayServiceCollection)) {
    super(serviceCollection.CollectionOfBusinessActiveTime.bind(serviceCollection), inject(BusinessActiveTimeBuilder));
    this.currentInstance = new BusinessActiveTime();
  }

  @Input()
  public set weekDay(value: WeekDay) {
    this.masterInstance = { ...value };
    //this.currentInstance.weekDay = { ...value };
    this.sourceInstance.weekDay = { ...value };
  }

  public businessLinker: ForeignkeyLinker<Business> = new ForeignkeyLinker<Business>(inject(BusinessService), true);

}
