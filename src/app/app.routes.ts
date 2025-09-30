import { Routes } from '@angular/router';
import { Explore } from './components/explore/explore';
import { ServicesDetailed } from './components/services-detailed/services-detailed';
import { ServiceProfileComponent } from './components/service-profile/service-profile';
import { MessagesComponent } from './components/messages/messages';

export const routes: Routes = [
    { path: 'customer/explore', component: Explore },
    { path: 'customer/services/:category', component: ServicesDetailed },
    { path: 'customer/service-profile/:id', component: ServiceProfileComponent },
    { path: 'customer/messages', component: MessagesComponent },
    { path: 'customer/messages/:id', component: MessagesComponent }
];
