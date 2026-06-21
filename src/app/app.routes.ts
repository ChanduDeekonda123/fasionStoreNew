import { Routes } from '@angular/router';
import { canActivateGuard } from './auth/can-activate-guard';
export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        loadComponent: () => import('./login/login').then(m => m.Login)
    },
    {
        path: 'user',
        loadComponent: () => import('./user-dashboard/user-dashboard').then(m => m.UserDashboard),
        canActivate: [canActivateGuard],
        children: [
            { path: '', redirectTo: 'userList', pathMatch: 'full' },
            { path: 'userList', loadComponent: () => import('./user-list/user-list').then(m => m.UserList) },
            { path: 'general', loadComponent: () => import('./user_form/general-forms/general-forms').then(m => m.GeneralForms) },
            { path: 'basic', loadComponent: () => import('./user_form/basic/basic').then(m => m.basic) },
            { path: 'address', loadComponent: () => import('./address-details/address-details').then(m => m.AddressDetails) },
            { path: 'bank', loadComponent: () => import('./bank-details/bank-details').then(m => m.BankDetails) },
            { path: 'confirmation', loadComponent: () => import('./confirmation/confirmation').then(m => m.Confirmation) },
            {
                path: 'region',
                children: [
                    { path: '', loadComponent: () => import('./region/region-list/region-list').then(m => m.RegionList) },
                    { path: 'region-add', loadComponent: () => import('./region/region-add/region-add').then(m => m.RegionAdd) },
                    { path: 'region-confirmation', loadComponent: () => import('./region/region-confirmation/region-confirmation').then(m => m.RegionConfirmation) },
                ]
            },
            {
                path:'business-unit',
                children:[
                    { path:'', loadComponent:() => import('./business-unit/business-unit-list/business-unit-list').then(m => m.BusinessUnitList)},
                    { path:'business-unit-add', loadComponent:() => import('./business-unit/business-unit-add/business-unit-add').then(m =>m.BusinessUnitAdd)},
                    { path:'business-unit-confirmation', loadComponent:() => import('./business-unit/business-unit-confirmation/business-unit-confirmation').then(m =>m.BusinessUnitConfirmation)}
                ]
            },
            {
                path:'currency',
                children:[
                {path:'', loadComponent:() => import('./currency/currency-list/currency-list').then(m =>m.CurrencyList)},
                { path:'currency-add', loadComponent:() => import('./currency/currency-add/currency-add').then(m =>m.CurrencyAdd)},
                { path:'currency-confirmation', loadComponent:() => import('./currency/currency-confirmation/currency-confirmation').then(m =>m.CurrencyConfirmation)}
                ]
            },
            {
                path:'delivery-team',
                children:[
                    { path:'', loadComponent:() => import('./delivery-team/delivery-team-list/delivery-team-list').then(m =>m.DeliveryTeamList)},
                    { path:'delivery-team-add', loadComponent:() => import('./delivery-team/delivery-team-add/delivery-team-add').then(m =>m.DeliveryTeamAdd)},
                    { path:'delivery-team-confirmation', loadComponent:() => import('./delivery-team/delivery-team-confirmation/delivery-team-confirmation').then(m =>m.DeliveryTeamConfirmation)}
                ]
            },
            {
                path:'geo-location',
                children:[
                    { path:'', loadComponent:() => import('./geo-location/geo-location-list/geo-location-list').then(m =>m.GeoLocationList)},
                    { path:'geo-location-add', loadComponent:() => import('./geo-location/geo-location-add/geo-location-add').then(m =>m.GeoLocationAdd)},
                    { path:'geo-location-confirmation', loadComponent:() => import('./geo-location/geo-location-confirmation/geo-location-confirmation').then(m =>m.GeoLocationConfirmation)}
                ]
            },
            {
                path:'group-master',
                children:[
                    { path:'', loadComponent:() => import('./group-master/group-master-list/group-master-list').then(m =>m.GroupMasterList)},
                    { path:'group-master-add', loadComponent:() => import('./group-master/group-master-add/group-master-add').then(m =>m.GroupMasterAdd)},
                    { path:'group-master-confirmation', loadComponent:() => import('./group-master/group-master-confirmation/group-master-confirmation').then(m =>m.GroupMasterConfirmation)}
                ]
            },
            {
                path:'industry-master',
                children:[
                    { path:'', loadComponent:() => import('./industry-master/industry-master-list/industry-master-list').then(m => m.IndustryMasterList) },
                    { path:'industry-master-add', loadComponent:() => import('./industry-master/industry-master-add/industry-master-add').then(m =>m.IndustryMasterAdd)},
                    { path:'industry-master-confirmation', loadComponent:() => import('./industry-master/industry-master-confirmation/industry-master-confirmation').then(m =>m.IndustryMasterConfirmation)}
                ]
            },
            {
                path:'material-service',
                children:[
                    { path:'', loadComponent:() => import('./material-service/material-service-list/material-service-list').then(m =>m.MaterialServiceList)},
                    { path:'material-service-add', loadComponent:() => import('./material-service/material-service-add/material-service-add').then(m =>m.MaterialServiceAdd)},
                    { path:'material-service-confirmation', loadComponent:() => import('./material-service/material-service-confirmation/material-service-confirmation').then(m =>m.MaterialServiceConfirmation)}
                ]
            },
            {
                path:'material-type',
                children:[
                    { path:'', loadComponent:() => import('./material-type/material-type-list/material-type-list').then(m =>m.MaterialTypeList)},
                    { path:'material-type-add', loadComponent:() => import('./material-type/material-type-add/material-type-add').then(m =>m.MaterialTypeAdd)},
                    { path:'material-type-confirmation', loadComponent:() => import('./material-type/material-type-confirmation/material-type-confirmation').then(m =>m.MaterialTypeConfirmation)}
                ]
            },
            {
                path:'mode-of-payment',
                children:[
                    { path:'', loadComponent:()=> import('./mode-of-payment/mode-of-payment-list/mode-of-payment-list').then(m =>m.ModeOfPaymentList)},
                    { path:'mode-of-payment-add', loadComponent:()=> import('./mode-of-payment/mode-of-payment-add/mode-of-payment-add').then(m =>m.ModeOfPaymentAdd)},
                    { path:'mode-of-payment-confirmation', loadComponent:() => import('./mode-of-payment/mode-of-payment-confirmation/mode-of-payment-confirmation').then(m=>m.ModeOfPaymentConfirmation)}
                ]
            },
            {
                path:'mode-of-transport',
                children:[
                    { path:'', loadComponent:()=> import('./mode-of-transport/mode-of-transport-list/mode-of-transport-list').then(m =>m.ModeOfTransportList)},
                    { path:'mode-of-transport-add', loadComponent:() => import('./mode-of-transport/mode-of-transport-add/mode-of-transport-add').then(m=>m.ModeOfTransportAdd)},
                    { path:'mode-of-transport-confirmation', loadComponent:()=> import('./mode-of-transport/mode-of-transport-confirmation/mode-of-transport-confirmation').then(m =>m.ModeOfTransportConfirmation)},
                ]
            },
            {
                path:'unit-of-measurement',
                children:[
                    { path:'', loadComponent:() => import('./unit-of-measurement/unit-of-measurement-list/unit-of-measurement-list').then(m=>m.UnitOfMeasurementList)},
                    { path:'unit-of-measurement-add', loadComponent:() => import('./unit-of-measurement/unit-of-measurement-add/unit-of-measurement-add').then(m=>m.UnitOfMeasurementAdd)},
                    { path:'unit-of-measurement-confirmation', loadComponent:() => import('./unit-of-measurement/unit-of-measurement-confirmation/unit-of-measurement-confirmation').then(m=>m.UnitOfMeasurementConfirmation)}
                ]
            },
        ]
    },
    {
        path: 'admin',
        loadComponent: () => import('./admin/admin-dashboard/admin-dashboard').then(m => m.AdminDashboard),
        canActivate: [canActivateGuard],
        children: [
            { path: '', redirectTo: 'adminList', pathMatch: 'full' },
            { path: 'adminList', loadComponent: () => import('./admin/admin-work-flow-list/admin-work-flow-list').then(m => m.AdminWorkFlowList) },
            { path: 'permissions', loadComponent: () => import('./admin/admin-permissions/admin-permissions').then(m => m.AdminPermissions) },
            { path: 'adminWorkFlow', loadComponent: () => import('./admin/admin-work-flow/admin-work-flow').then(m => m.AdminWorkFlow) }
        ]
    },
    {
        path: '**',
        redirectTo: 'login'
    }
];