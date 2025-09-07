

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { Placement, PlacementService } from '..';
import { PlacementEditUI } from '../edit/placement.edit'
import { PlacementDeleteUI } from '../delete/placement.delete'
import { Plan } from '../../plan';
import { PlanEditUI } from '../../plan/edit/plan.edit';



@Component({
  selector: 'core-placement-index',
  templateUrl: './placement.hub.html',
  styleUrls: ['./placement.hub.scss'],
  providers: [PlacementService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    PlacementEditUI,
    PlacementDeleteUI,
    PlanEditUI,
  ]
})
export class PlacementHubUI extends HubUI<Placement> implements IHubUI<Placement> {

  constructor(public override service: PlacementService = inject(PlacementService)) {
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
    plan.placement = this.currentInstance;
    this.planEditUI.Show(plan);
  }


}
