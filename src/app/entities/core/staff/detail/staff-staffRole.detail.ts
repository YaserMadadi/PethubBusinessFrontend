
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { Staff, StaffServiceCollection } from '../../staff';
import { StaffRole, StaffRoleBuilder } from '../../staffRole';
import { StaffRoleEditUI } from '../../staffRole/edit/staffRole.edit'
import { StaffRoleDeleteUI } from '../../staffRole/delete/staffRole.delete'
import { Role, RoleService } from '../../role';



@Component({
  selector: 'core-staff-staffRole-detail',
  templateUrl: './staff-staffRole.detail.html',
  styleUrls: ['./staff-staffRole.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    LookupComponent,
    StaffRoleEditUI,        
    StaffRoleDeleteUI,
  ]
}) 
export class Staff_StaffRole_DetailUI extends DetailUI<Staff, StaffRole> {

  constructor(private serviceCollection: StaffServiceCollection = inject(StaffServiceCollection)) {
    super(serviceCollection.CollectionOfStaffRole.bind(serviceCollection), inject(StaffRoleBuilder));
    this.currentInstance = new StaffRole();
  }

  @Input()
  public set staff(value: Staff) {
    this.masterInstance = { ...value };
    //this.currentInstance.staff = { ...value };
    this.sourceInstance.staff = { ...value };
  }

  public roleLinker: ForeignkeyLinker<Role> = new ForeignkeyLinker<Role>(inject(RoleService), true);

}
