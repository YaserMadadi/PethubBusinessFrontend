

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { StaffRoleSuspension, StaffRoleSuspensionService } from '..';
import { StaffRole } from '../../staffRole';



@Component({
  selector: 'core-staffRoleSuspension-edit',
  templateUrl: './staffRoleSuspension.edit.html',
  styleUrls: ['./staffRoleSuspension.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class StaffRoleSuspensionEditUI extends EditUI<StaffRoleSuspension> {
    
  constructor(public override service: StaffRoleSuspensionService = inject(StaffRoleSuspensionService )) {
    super(service); 
    this.staffRoleLinker = new ForeignkeyLinker<StaffRole>(this.service.staffRoleService, true);
  }

  @Input() 
  set staffRoleLocked(value: boolean) {
    this.staffRoleLinker.locked = value;
  }

  public staffRoleLinker: ForeignkeyLinker<StaffRole>;

}
