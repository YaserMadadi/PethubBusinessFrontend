

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { Duration, DurationService } from '..';
import { DurationEditUI } from '../edit/duration.edit'
import { DurationDeleteUI } from '../delete/duration.delete'
import { Plan } from '../../plan';
import { PlanEditUI } from '../../plan/edit/plan.edit';



@Component({
  selector: 'core-duration-index',
  templateUrl: './duration.hub.html',
  styleUrls: ['./duration.hub.scss'],
  providers: [DurationService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    DurationEditUI,
    DurationDeleteUI,
    PlanEditUI,
  ]
})
export class DurationHubUI extends HubUI<Duration> implements IHubUI<Duration> {

  constructor(public override service: DurationService = inject(DurationService)) {
    super(service);
    

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  تعرفه درج آگهی', () => this.onAddPlan()),];

    this.linkedEntityItems = [
		];
  }

  

  
  @ViewChild('planEditUI')
  public planEditUI!: PlanEditUI;

  onAddPlan() {
    let plan = new Plan();
    plan.duration = this.currentInstance;
    this.planEditUI.Show(plan);
  }


}
