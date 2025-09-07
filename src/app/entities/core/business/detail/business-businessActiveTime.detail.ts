
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Business, BusinessServiceCollection } from '../../business';
import { BusinessActiveTime, BusinessActiveTimeBuilder } from '../../businessActiveTime';
import { BusinessActiveTimeEditUI } from '../../businessActiveTime/edit/businessActiveTime.edit'
import { BusinessActiveTimeDeleteUI } from '../../businessActiveTime/delete/businessActiveTime.delete'
import { WeekDay, WeekDayService } from '../../weekDay';



@Component({
  selector: 'core-business-businessActiveTime-detail',
  templateUrl: './business-businessActiveTime.detail.html',
  styleUrls: ['./business-businessActiveTime.detail.scss'],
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
export class Business_BusinessActiveTime_DetailUI extends DetailUI<Business, BusinessActiveTime> {

  constructor(private serviceCollection: BusinessServiceCollection = inject(BusinessServiceCollection)) {
    super(serviceCollection.CollectionOfBusinessActiveTime.bind(serviceCollection), inject(BusinessActiveTimeBuilder));
    this.currentInstance = new BusinessActiveTime();
  }

  @Input()
  public set business(value: Business) {
    this.masterInstance = { ...value };
    //this.currentInstance.business = { ...value };
    this.sourceInstance.business = { ...value };
  }

  public weekDayLinker: ForeignkeyLinker<WeekDay> = new ForeignkeyLinker<WeekDay>(inject(WeekDayService), true);

}
