

import { Routes } from '@angular/router';

import { AuthGuard } from '../../../core/security/auth.gaurd';


export const trade_routes : Routes = [
  
    { 
        path: 'applydiscountcredit', 
        loadComponent: () => import('./applyDiscountCredit/hub/applyDiscountCredit.hub').then(m => m.ApplyDiscountCreditHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'ApplyDiscountCredit' }  
    },
    {
        path: 'applydiscountcredit/:id',
        loadComponent: () => import('./applyDiscountCredit/master/applyDiscountCredit.master').then(m => m.ApplyDiscountCreditMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'discount', 
        loadComponent: () => import('./discount/hub/discount.hub').then(m => m.DiscountHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Discount' }  
    },
    {
        path: 'discount/:id',
        loadComponent: () => import('./discount/master/discount.master').then(m => m.DiscountMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'discountcredit', 
        loadComponent: () => import('./discountCredit/hub/discountCredit.hub').then(m => m.DiscountCreditHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'DiscountCredit' }  
    },
    {
        path: 'discountcredit/:id',
        loadComponent: () => import('./discountCredit/master/discountCredit.master').then(m => m.DiscountCreditMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'discounttype', 
        loadComponent: () => import('./discountType/hub/discountType.hub').then(m => m.DiscountTypeHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'DiscountType' }  
    },
    {
        path: 'discounttype/:id',
        loadComponent: () => import('./discountType/master/discountType.master').then(m => m.DiscountTypeMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'invoice', 
        loadComponent: () => import('./invoice/hub/invoice.hub').then(m => m.InvoiceHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Invoice' }  
    },
    {
        path: 'invoice/:id',
        loadComponent: () => import('./invoice/master/invoice.master').then(m => m.InvoiceMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'payment', 
        loadComponent: () => import('./payment/hub/payment.hub').then(m => m.PaymentHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Payment' }  
    },
    {
        path: 'payment/:id',
        loadComponent: () => import('./payment/master/payment.master').then(m => m.PaymentMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'paymentstatus', 
        loadComponent: () => import('./paymentStatus/hub/paymentStatus.hub').then(m => m.PaymentStatusHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'PaymentStatus' }  
    },
    {
        path: 'paymentstatus/:id',
        loadComponent: () => import('./paymentStatus/master/paymentStatus.master').then(m => m.PaymentStatusMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'paymenttype', 
        loadComponent: () => import('./paymentType/hub/paymentType.hub').then(m => m.PaymentTypeHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'PaymentType' }  
    },
    {
        path: 'paymenttype/:id',
        loadComponent: () => import('./paymentType/master/paymentType.master').then(m => m.PaymentTypeMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
    { 
        path: 'refund', 
        loadComponent: () => import('./refund/hub/refund.hub').then(m => m.RefundHubUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Refund' }  
    },
    {
        path: 'refund/:id',
        loadComponent: () => import('./refund/master/refund.master').then(m => m.RefundMasterUI),
        pathMatch: 'full',
        //canActivate: [AuthGuard], 
        data: { title: 'Menu' }
    },
    
];

//   ****    should be added into root.routes.ts
//  { path: 'Trade', loadChildren: () => import('./entities/trade/trade.routes').then(x => x.trade_routes) }