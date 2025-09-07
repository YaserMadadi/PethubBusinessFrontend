
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { StaffRole, StaffRoleServiceCollection } from '../../staffRole';
import { StaffRoleSuspension, StaffRoleSuspensionBuilder } from '../../staffRoleSuspension';
import { StaffRoleSuspensionEditUI } from '../../staffRoleSuspension/edit/staffRoleSuspension.edit'
import { StaffRoleSuspensionDeleteUI } from '../../staffRoleSuspension/delete/staffRoleSuspension.delete'



@Component({
  selector: 'core-staffRole-staffRoleSuspension-detail',
  templateUrl: './staffRole-staffRoleSuspension.detail.html',
  styleUrls: ['./staffRole-staffRoleSuspension.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    
    StaffRoleSuspensionEditUI,        
    StaffRoleSuspensionDeleteUI,
  ]
}) 
export class StaffRole_StaffRoleSuspension_DetailUI extends DetailUI<StaffRole, StaffRoleSuspension> {

  constructor(private serviceCollection: StaffRoleServiceCollection = inject(StaffRoleServiceCollection)) {
    super(serviceCollection.CollectionOfStaffRoleSuspension.bind(serviceCollection), inject(StaffRoleSuspensionBuilder));
    this.currentInstance = new StaffRoleSuspension();
  }

  @Input()
  public set staffRole(value: StaffRole) {
    this.masterInstance = { ...value };
    //this.currentInstance.staffRole = { ...value };
    this.sourceInstance.staffRole = { ...value };
  }

  

}
