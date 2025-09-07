

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { Status, StatusService } from '..';
import { StatusEditUI } from '../edit/status.edit'
import { StatusDeleteUI } from '../delete/status.delete'
import { AdvertisementPlan } from '../../advertisementPlan';
import { AdvertisementPlanEditUI } from '../../advertisementPlan/edit/advertisementPlan.edit';



@Component({
  selector: 'core-status-index',
  templateUrl: './status.hub.html',
  styleUrls: ['./status.hub.scss'],
  providers: [StatusService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    StatusEditUI,
    StatusDeleteUI,
    AdvertisementPlanEditUI,
  ]
})
export class StatusHubUI extends HubUI<Status> implements IHubUI<Status> {

  constructor(public override service: StatusService = inject(StatusService)) {
    super(service);
    

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  پلن آگهی', () => this.onAddAdvertisementPlan()),];

    this.linkedEntityItems = [
		];
  }

  

  
  @ViewChild('advertisementPlanEditUI')
  public advertisementPlanEditUI!: AdvertisementPlanEditUI;

  onAddAdvertisementPlan() {
    let advertisementPlan = new AdvertisementPlan();
    advertisementPlan.status = this.currentInstance;
    this.advertisementPlanEditUI.Show(advertisementPlan);
  }


}
