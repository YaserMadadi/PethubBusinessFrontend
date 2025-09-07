import { Component, inject, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NgScrollbar } from 'ngx-scrollbar';

import { IconDirective } from '@coreui/icons-angular';
import {
  ContainerComponent,
  INavData,
  ShadowOnScrollDirective,
  SidebarBrandComponent,
  SidebarComponent,
  SidebarFooterComponent,
  SidebarHeaderComponent,
  SidebarNavComponent,
  SidebarToggleDirective,
  SidebarTogglerDirective
} from '@coreui/angular';

import { DefaultFooterComponent, DefaultHeaderComponent } from './';
import { navItems } from './_nav';
import { AuthGuard } from '../../../core/security/auth.gaurd';
import { MenuSectionService } from '../../entities/app/menuSection';
import { MenuSectionServiceExtended } from '../../partial/app/menuSection/menuSection.service.extended';
import { lastValueFrom } from 'rxjs';
import { forEach } from 'lodash-es';

function isOverflown(element: HTMLElement) {
  return (
    element.scrollHeight > element.clientHeight ||
    element.scrollWidth > element.clientWidth
  );
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './default-layout.component.html',
  styleUrls: ['./default-layout.component.scss'],
  imports: [
    SidebarComponent,
    SidebarHeaderComponent,
    SidebarBrandComponent,
    SidebarNavComponent,
    SidebarFooterComponent,
    SidebarToggleDirective,
    SidebarTogglerDirective,
    ContainerComponent,
    DefaultFooterComponent,
    DefaultHeaderComponent,
    IconDirective,
    NgScrollbar,
    RouterOutlet,
    RouterLink,
    ShadowOnScrollDirective
  ]
})
export class DefaultLayoutComponent implements OnInit {

  constructor(private menuSectionService: MenuSectionServiceExtended = inject(MenuSectionServiceExtended)) {

  }
  ngOnInit(): void {
    this.reloadMenu();
  }

  public navItems = [...navItems];

  public items: INavData[] = [];

  initMenu() {
    this.navItems = [];
    this.navItems.push({
      name: 'داشبــورد', url: '', icon: 'bi bi-clipboard-data'

    });
  }

  reloadMenu() {

    console.log("Load Menu");
    //if (AuthGuard.UserType == "Staff") {
    let list = lastValueFrom(this.menuSectionService.loadUserMenu(AuthGuard.UserType));

    let index: number = 0;

    list.then(items => {
      this.initMenu();
      items
      let childItems: INavData[] = [];
      console.log('items count : ', items.length);
      items.forEach(menuSection => {
        this.navItems.push({
          name: menuSection.name,
          title: true,
          class: 'navTitle'
        });

        menuSection.listOfMenu.forEach(menu => {

          menu.listOfMenuItem.forEach(menuItem => {
            childItems?.push({
              name: menuItem.name,
              url: menuItem.url,
              icon: menuItem.icon,
            });
          });

          let m: INavData = { name: menu.name, url: menu.url, icon: menu.icon, children: childItems };
          this.navItems.push(m);
          childItems = [];
        });
      });
    })

    //}
  }
}
