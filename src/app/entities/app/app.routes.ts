

import { Routes } from '@angular/router';

import { AuthGuard } from '../../../core/security/auth.gaurd';


export const app_routes : Routes = [
  
    { 
        path: 'credentialconfirmation', 
        loadComponent: () => import('./credentialConfirmation/hub/credentialConfirmation.hub').then(m => m.CredentialConfirmationHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'CredentialConfirmation' }  
    },
    {
        path: 'credentialconfirmation/:id',
        loadComponent: () => import('./credentialConfirmation/master/credentialConfirmation.master').then(m => m.CredentialConfirmationMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'menu', 
        loadComponent: () => import('./menu/hub/menu.hub').then(m => m.MenuHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }  
    },
    {
        path: 'menu/:id',
        loadComponent: () => import('./menu/master/menu.master').then(m => m.MenuMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'menuitem', 
        loadComponent: () => import('./menuItem/hub/menuItem.hub').then(m => m.MenuItemHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'MenuItem' }  
    },
    {
        path: 'menuitem/:id',
        loadComponent: () => import('./menuItem/master/menuItem.master').then(m => m.MenuItemMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'menusection', 
        loadComponent: () => import('./menuSection/hub/menuSection.hub').then(m => m.MenuSectionHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'MenuSection' }  
    },
    {
        path: 'menusection/:id',
        loadComponent: () => import('./menuSection/master/menuSection.master').then(m => m.MenuSectionMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'messagetype', 
        loadComponent: () => import('./messageType/hub/messageType.hub').then(m => m.MessageTypeHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'MessageType' }  
    },
    {
        path: 'messagetype/:id',
        loadComponent: () => import('./messageType/master/messageType.master').then(m => m.MessageTypeMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'usercredential', 
        loadComponent: () => import('./userCredential/hub/userCredential.hub').then(m => m.UserCredentialHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'UserCredential' }  
    },
    {
        path: 'usercredential/:id',
        loadComponent: () => import('./userCredential/master/userCredential.master').then(m => m.UserCredentialMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'usertype', 
        loadComponent: () => import('./userType/hub/userType.hub').then(m => m.UserTypeHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'UserType' }  
    },
    {
        path: 'usertype/:id',
        loadComponent: () => import('./userType/master/userType.master').then(m => m.UserTypeMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
];

//   ****    should be added into root.routes.ts
//  { path: 'App', loadChildren: () => import('./entities/app/app.routes').then(x => x.app_routes) }