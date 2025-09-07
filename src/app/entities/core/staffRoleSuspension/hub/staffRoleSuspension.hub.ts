

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { StaffRoleSuspension, StaffRoleSuspensionService } from '..';
import { StaffRoleSuspensionEditUI } from '../edit/staffRoleSuspension.edit'
import { StaffRoleSuspensionDeleteUI } from '../delete/staffRoleSuspension.delete'
import { StaffRole } from '../../staffRole';
import { StaffRoleSuspensionResolve } from '../../staffRoleSuspensionResolve';
import { StaffRoleSuspensionResolveEditUI } from '../../staffRoleSuspensionResolve/edit/staffRoleSuspensionResolve.edit';



@Component({
  selector: 'core-staffRoleSuspension-index',
  templateUrl: './staffRoleSuspension.hub.html',
  styleUrls: ['./staffRoleSuspension.hub.scss'],
  providers: [StaffRoleSuspensionService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    StaffRoleSuspensionEditUI,
    StaffRoleSuspensionDeleteUI,
    LookupComponent,
		StaffRoleSuspensionResolveEditUI,
  ]
})
export class StaffRoleSuspensionHubUI extends HubUI<StaffRoleSuspension> implements IHubUI<StaffRoleSuspension> {

  constructor(public override service: StaffRoleSuspensionService = inject(StaffRoleSuspensionService)) {
    super(service);
    this.staffRoleLinker = new ForeignkeyLinker<StaffRole>(this.service.staffRoleService, true);

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  رفع تعلیق عضویت', () => this.onAddStaffRoleSuspensionResolve()),];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  گروه های کاربری پرسنل', () => this.navigateToUrl('/core/staffRole')),
		];
  }

  public staffRoleLinker: ForeignkeyLinker<StaffRole>;

  
  @ViewChild('staffRoleSuspensionResolveEditUI')
  public staffRoleSuspensionResolveEditUI!: StaffRoleSuspensionResolveEditUI;

  onAddStaffRoleSuspensionResolve() {
    let staffRoleSuspensionResolve = new StaffRoleSuspensionResolve();
    staffRoleSuspensionResolve.staffRoleSuspension = this.currentInstance;
    this.staffRoleSuspensionResolveEditUI.Show(staffRoleSuspensionResolve);
  }


}
