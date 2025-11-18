import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

//modulos
import { AppRoutingModule } from './app-routing.module';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
//componentes
import { AppComponent } from './app.component';
import { InicioComponent } from './components/inicio/inicio.component';
import { BienvenidoComponent } from './components/inicio/bienvenido/bienvenido.component';
import { LoginComponent } from './components/inicio/login/login.component';
import { RegisterComponent } from './components/inicio/register/register.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { CambiarPasswordComponent } from './components/dashboard/cambiar-password/cambiar-password.component';
import { PreoperacionalComponent } from './components/dashboard/preoperacional/preoperacional.component';
import { NavbarComponent } from './components/dashboard/navbar/navbar.component';
import { MantenimientosComponent } from './components/dashboard/mantenimientos/mantenimientos.component';
import { FotosEstadoComponent } from './components/dashboard/mantenimientos/fotos-estado/fotos-estado.component';
import { GastosMantenimientoComponent } from './components/dashboard/mantenimientos/gastos-mantenimiento/gastos-mantenimiento.component';

@NgModule({
  declarations: [
    AppComponent,
    InicioComponent,
    BienvenidoComponent,
    LoginComponent,
    RegisterComponent,
    DashboardComponent,
    CambiarPasswordComponent,
    PreoperacionalComponent,
    NavbarComponent,
    MantenimientosComponent,
    FotosEstadoComponent,
    GastosMantenimientoComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
