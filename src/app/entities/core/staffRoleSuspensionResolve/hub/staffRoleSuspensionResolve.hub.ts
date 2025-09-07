

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { StaffRoleSuspensionResolve, StaffRoleSuspensionResolveService } from '..';
import { StaffRoleSuspensionResolveEditUI } from '../edit/staffRoleSuspensionResolve.edit'
import { StaffRoleSuspensionResolveDeleteUI } from '../delete/staffRoleSuspensionResolve.delete'
import { StaffRoleSuspension } from '../../staffRoleSuspension';



@Component({
  selector: 'core-staffRoleSuspensionResolve-index',
  templateUrl: './staffRoleSuspensionResolve.hub.html',
  styleUrls: ['./staffRoleSuspensionResolve.hub.scss'],
  providers: [StaffRoleSuspensionResolveService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    StaffRoleSuspensionResolveEditUI,
    StaffRoleSuspensionResolveDeleteUI,
    LookupComponent,
  ]
})
export class StaffRoleSuspensionResolveHubUI extends HubUI<StaffRoleSuspensionResolve> implements IHubUI<StaffRoleSuspensionResolve> {

  constructor(public override service: StaffRoleSuspensionResolveService = inject(StaffRoleSuspensionResolveService)) {
    super(service);
    this.staffRoleSuspensionLinker = new ForeignkeyLinker<StaffRoleSuspension>(this.service.staffRoleSuspensionService, true);

    this.quickAddItems = [];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  تعلیق عضویت در گروه', () => this.navigateToUrl('/core/staffRoleSuspension')),
		];
  }

  public staffRoleSuspensionLinker: ForeignkeyLinker<StaffRoleSuspension>;

  

}
