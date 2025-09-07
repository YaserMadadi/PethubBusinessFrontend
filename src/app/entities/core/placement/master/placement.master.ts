import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tabs2Module } from '@coreui/angular';

import { SHARED_PIPES } from '../../../../../core/ui/pipes';
import { MasterUI, IMasterUI } from '../../../../../core/ui/baseUI';
import { MasterButtons, PresenterTextBox, IndexHeader } from '../../../../../core/ui/components';

import { Placement, PlacementService } from '..';
import { Placement_Plan_DetailUI } from '../detail/placement-plan.detail';



@Component({
  selector: 'core-placement-master',
  templateUrl: './placement.master.html',
  styleUrls: ['./placement.master.scss'],
  providers: [
    PlacementService,
  ],
  imports: [
    Tabs2Module,
    CommonModule,
    SHARED_PIPES,
    MasterButtons,
    IndexHeader,
    PresenterTextBox,
    //PlacementEditUI,        
    //PlacementDeleteUI,
    Placement_Plan_DetailUI
  ]
})
export class PlacementMasterUI extends MasterUI<Placement> implements IMasterUI<Placement> {

  constructor() {
    super(inject(PlacementService))
  }


}
