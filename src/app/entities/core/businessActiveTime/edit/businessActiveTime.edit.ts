

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { BusinessActiveTime, BusinessActiveTimeService } from '..';
import { Business } from '../../business';
import { WeekDay } from '../../weekDay';



@Component({
  selector: 'core-businessActiveTime-edit',
  templateUrl: './businessActiveTime.edit.html',
  styleUrls: ['./businessActiveTime.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class BusinessActiveTimeEditUI extends EditUI<BusinessActiveTime> {
    
  constructor(public override service: BusinessActiveTimeService = inject(BusinessActiveTimeService )) {
    super(service); 
    this.businessLinker = new ForeignkeyLinker<Business>(this.service.businessService, true);
		this.weekDayLinker = new ForeignkeyLinker<WeekDay>(this.service.weekDayService, true);
  }

  @Input() 
  set businessLocked(value: boolean) {
    this.businessLinker.locked = value;
  }

	@Input() 
  set weekDayLocked(value: boolean) {
    this.weekDayLinker.locked = value;
  }

  public businessLinker: ForeignkeyLinker<Business>;

	public weekDayLinker: ForeignkeyLinker<WeekDay>;

}
