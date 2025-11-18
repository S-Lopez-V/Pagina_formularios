import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { BienvenidoComponent } from './components/inicio/bienvenido/bienvenido.component';
import { RegisterComponent } from './components/inicio/register/register.component';
import { LoginComponent } from './components/inicio/login/login.component';
import { InicioComponent } from './components/inicio/inicio.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { PreoperacionalComponent } from './components/dashboard/preoperacional/preoperacional.component';
import { CambiarPasswordComponent } from './components/dashboard/cambiar-password/cambiar-password.component'

const routes: Routes = [
  {path:'',redirectTo:'/inicio',pathMatch:'full'},
  {path:'inicio',component: InicioComponent, children:[
    {path:'',component: BienvenidoComponent},
    {path:'register',component: RegisterComponent},
    {path:'login',component: LoginComponent},
]},
{path:'dashboard', component: DashboardComponent, children:[
  {path: '',component: PreoperacionalComponent},
  {path: 'cambiarPassword', component: CambiarPasswordComponent},
]},
  {path:'**',redirectTo:'bienvenidos',pathMatch:'full'}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
