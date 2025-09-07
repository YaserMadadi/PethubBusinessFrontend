

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { StaffRole, StaffRoleService } from '..';
import { Role } from '../../role';
import { Staff } from '../../staff';



@Component({
  selector: 'core-staffRole-edit',
  templateUrl: './staffRole.edit.html',
  styleUrls: ['./staffRole.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class StaffRoleEditUI extends EditUI<StaffRole> {
    
  constructor(public override service: StaffRoleService = inject(StaffRoleService )) {
    super(service); 
    this.roleLinker = new ForeignkeyLinker<Role>(this.service.roleService, true);
		this.staffLinker = new ForeignkeyLinker<Staff>(this.service.staffService, true);
  }

  @Input() 
  set roleLocked(value: boolean) {
    this.roleLinker.locked = value;
  }

	@Input() 
  set staffLocked(value: boolean) {
    this.staffLinker.locked = value;
  }

  public roleLinker: ForeignkeyLinker<Role>;

	public staffLinker: ForeignkeyLinker<Staff>;

}
