import { RouterModule, Routes } from '@angular/router';
import { PrivateCloud } from './private-cloud/private-cloud';
import { Body } from './body/body';
import { Continous } from './continous/continous';
import { Theallinone } from './theallinone/theallinone';
import { NextGeneration } from './next-generation/next-generation';
import { SecureVirtual } from './secure-virtual/secure-virtual';
import { NgModule } from '@angular/core';
import { Service1 } from './service-1/service-1';
import { Service2 } from './service-2/service-2';
import { Service3 } from './service-3/service-3';
import { Paymentenquery } from './paymentenquery/paymentenquery';
import { UbxLandingPage } from './ubx-landing-page/ubx-landing-page';

export const routes: Routes = [
     { path: 'private', component: PrivateCloud },
     { path: 'all-in-one', component: Theallinone },
     { path: 'continous', component: Continous },
     { path: 'next-generation', component: NextGeneration },
     { path: 'offerings', component: Service1 },
     { path: 'cyber-security', component: Service2 },
     { path: 'cr-service', component: Service3 },
      { path: 'payment-enquery', component: Paymentenquery },
      { path: 'secure-virtual', component: SecureVirtual },
      { path: 'ubx-landing', component: UbxLandingPage },
     { path: '', component: Body },
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}