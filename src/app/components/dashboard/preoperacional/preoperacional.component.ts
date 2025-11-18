import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

interface SaludItem {
  pregunta: string;
  respuesta: string;
}

@Component({
  selector: 'app-preoperacional',
  templateUrl: './preoperacional.component.html',
  styleUrls: ['./preoperacional.component.css']
})
export class PreoperacionalComponent implements OnInit {

  preoperacionalForm: FormGroup;
  
  // 1) Campaña de Prevención
  conoceCampana: string = '';

  // 2) Datos del Conductor y Moto
  // (manejados por el FormGroup)

  // 3) Estado del Vehículo
  documentacionVigente: string = '';
  estadoGeneralVehiculo: string = '';
  estadoSistemasAccesorios: string = '';

  // 4) Certificación de Salud
  saludItems: SaludItem[] = [
    { pregunta: 'No estando bajo efecto del alcohol', respuesta: '' },
    { pregunta: 'No estando bajo efectos de sustancias alucinógenas o psicoactivas', respuesta: '' },
    { pregunta: 'Haciendo uso de gafas si le han sido recetado gafas las usa', respuesta: '' },
    { pregunta: 'Estando sin fatiga por horas de conducción o con sueño', respuesta: '' },
    { pregunta: 'No estando bajo el efecto de medicamentos que produzcan somnolencia, fatiga o disminuyan las capacidades para la conducción', respuesta: '' },
    { pregunta: 'Siendo consciente de No usar distractores en la conducción (celular, alimentación, maquillarse, etc)', respuesta: '' },
    { pregunta: 'Conociendo y comprometiéndose al respeto de las políticas y lineamientos de seguridad y salud en el trabajo y seguridad vial de NCR y al cumplimiento de las normas de tránsito', respuesta: '' }
  ];

  // 5) Elementos en mal estado
  elementosMalEstado: string = '';

  // 6) Elementos que no cumplieron (arrays para checkboxes)
  documentacionItems: string[] = [
    'Licencia de Conducción',
    'Licencia de Tránsito vehículo',
    'Seguro Obligatorio',
    'Revisión tecnicomecánica'
  ];

  estadoGeneralItems: string[] = [
    'Llantas y Rines (Labrado y presión)',
    'Espejos Retrovisores izquierdo y derecho',
    'Cojinería y asientos',
    'Estado del tanque de combustible',
    'Tubo de escape/exhosto',
    'Reposapies'
  ];

  estadoMecanicoItems: string[] = [
    'Funcionamiento del Clutch',
    'Funcionamiento de frenos',
    'Funcionamiento acelerador',
    'Nivel aceite motor',
    'Nivel líquido de frenos',
    'Fuga de líquidos (gasolina, aceite)',
    'Funcionamiento dirección',
    'Estado de Batería',
    'Amortiguadores',
    'Estado de guayas'
  ];

  estadoSistemasItems: string[] = [
    'Luces altas y bajas',
    'Luces direccionales delanteros y traseros',
    'Luces traseras (cocuyos)',
    'Stop y Luz de freno',
    'Velocímetro',
    'Odómetro',
    'Encendido',
    'Testigos de tablero',
    'Bocina',
    'Herramientas básicas',
    'Casco con visor acrílico (marcado con placa)',
    'Chaleco reflectivo'
  ];

  // Arrays para almacenar elementos seleccionados
  documentacionNoVigente: string[] = [];
  estadoGeneralNoCumple: string[] = [];
  estadoMecanicoNoCumple: string[] = [];
  estadoSistemasNoCumple: string[] = [];

  // Estados de "perfecto estado" para cada categoría
  documentacionPerfectoEstado: string = '';
  estadoGeneralPerfectoEstado: string = '';
  estadoMecanicoPerfectoEstado: string = '';
  estadoSistemasPerfectoEstado: string = '';

  // 7) Confirmaciones
  confirmacionInsegura: string = '';
  confirmacionInspeccion: string = '';

  constructor(private fb: FormBuilder) {
    this.preoperacionalForm = this.fb.group({
      // Datos del conductor y moto
      qlid: ['', Validators.required],
      nombreCompleto: ['', Validators.required],
      placaMoto: ['', [Validators.required, Validators.pattern(/^[A-Z]{3}[0-9]{2}[A-Z]$/)]],
      kilometraje: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    // Inicialización si es necesaria
  }

  // Manejar entrada de placa - convertir a mayúsculas automáticamente
  onPlacaInput(event: any): void {
    const value = event.target.value.toUpperCase();
    event.target.value = value;
    this.preoperacionalForm.get('placaMoto')?.setValue(value);
  }

  // Validación del formulario
  isFormValid(): boolean {
    if (this.preoperacionalForm.invalid) return false;
    
    // Validar que se haya respondido la campaña
    if (!this.conoceCampana) return false;
    
    // Validar estado del vehículo
    if (!this.documentacionVigente || !this.estadoGeneralVehiculo || !this.estadoSistemasAccesorios) return false;
    
    // Validar salud
    for (let item of this.saludItems) {
      if (!item.respuesta) return false;
    }
    
    // Validar elementos en mal estado
    if (!this.elementosMalEstado) return false;
    
    // Si hay elementos en mal estado, validar que cada categoría tenga una respuesta
    if (this.elementosMalEstado === 'si') {
      // Cada categoría debe tener "perfecto estado" o al menos un elemento seleccionado
      const documentacionValida = this.documentacionPerfectoEstado === 'si' || this.documentacionNoVigente.length > 0;
      const estadoGeneralValido = this.estadoGeneralPerfectoEstado === 'si' || this.estadoGeneralNoCumple.length > 0;
      const estadoMecanicoValido = this.estadoMecanicoPerfectoEstado === 'si' || this.estadoMecanicoNoCumple.length > 0;
      const estadoSistemasValido = this.estadoSistemasPerfectoEstado === 'si' || this.estadoSistemasNoCumple.length > 0;
      
      if (!documentacionValida || !estadoGeneralValido || !estadoMecanicoValido || !estadoSistemasValido) {
        return false;
      }
    }
    
    // Si no hay elementos en mal estado, validar confirmaciones
    if (this.elementosMalEstado === 'no') {
      if (!this.confirmacionInsegura || !this.confirmacionInspeccion) return false;
    }
    
    return true;
  }

  // Verificar si el formulario está completo para habilitar el botón
  isFormComplete(): boolean {
    return this.isFormValid();
  }

  // Calcular el progreso del formulario
  getFormProgress(): number {
    let progress = 0;
    const totalSteps = 7; // Número total de secciones principales
    
    // 1) Campaña de Prevención
    if (this.conoceCampana) progress += 1;
    
    // 2) Datos del Conductor y Moto
    if (this.preoperacionalForm.get('qlid')?.value && 
        this.preoperacionalForm.get('nombreCompleto')?.value && 
        this.preoperacionalForm.get('placaMoto')?.value && 
        this.preoperacionalForm.get('kilometraje')?.value) {
      progress += 1;
    }
    
    // 3) Estado del Vehículo
    if (this.documentacionVigente && this.estadoGeneralVehiculo && this.estadoSistemasAccesorios) {
      progress += 1;
    }
    
    // 4) Certificación de Salud
    const saludCompleta = this.saludItems.every(item => item.respuesta);
    if (saludCompleta) progress += 1;
    
    // 5) Elementos en mal estado
    if (this.elementosMalEstado) progress += 1;
    
    // 6) Elementos que no cumplieron (si aplica)
    if (this.elementosMalEstado === 'si') {
      const documentacionValida = this.documentacionPerfectoEstado === 'si' || this.documentacionNoVigente.length > 0;
      const estadoGeneralValido = this.estadoGeneralPerfectoEstado === 'si' || this.estadoGeneralNoCumple.length > 0;
      const estadoMecanicoValido = this.estadoMecanicoPerfectoEstado === 'si' || this.estadoMecanicoNoCumple.length > 0;
      const estadoSistemasValido = this.estadoSistemasPerfectoEstado === 'si' || this.estadoSistemasNoCumple.length > 0;
      
      if (documentacionValida && estadoGeneralValido && estadoMecanicoValido && estadoSistemasValido) {
        progress += 1;
      }
    } else if (this.elementosMalEstado === 'no') {
      progress += 1;
    }
    
    // 7) Confirmaciones (si aplica)
    if (this.elementosMalEstado === 'no') {
      if (this.confirmacionInsegura && this.confirmacionInspeccion) {
        progress += 1;
      }
    } else {
      progress += 1; // Si hay elementos en mal estado, no necesita confirmaciones
    }
    
    return Math.round((progress / totalSteps) * 100);
  }

  // Envío del formulario
  onSubmit(): void {
    if (!this.isFormValid()) {
      alert('Por favor complete todos los campos requeridos.');
      return;
    }

    const formData = this.preoperacionalForm.value;
    const preoperacionalData = {
      // 1) Campaña de Prevención
      conoceCampana: this.conoceCampana,
      
      // 2) Datos del Conductor y Moto
      qlid: formData.qlid,
      nombreCompleto: formData.nombreCompleto,
      placaMoto: formData.placaMoto,
      kilometraje: formData.kilometraje,
      
      // 3) Estado del Vehículo
      documentacionVigente: this.documentacionVigente,
      estadoGeneralVehiculo: this.estadoGeneralVehiculo,
      estadoSistemasAccesorios: this.estadoSistemasAccesorios,
      
      // 4) Certificación de Salud
      saludItems: this.saludItems,
      
      // 5) Elementos en mal estado
      elementosMalEstado: this.elementosMalEstado,
      
      // 6) Elementos que no cumplieron (solo si aplica)
      elementosNoCumplen: this.elementosMalEstado === 'si' ? {
        documentacion: {
          perfectoEstado: this.documentacionPerfectoEstado === 'si',
          elementos: this.documentacionNoVigente
        },
        estadoGeneral: {
          perfectoEstado: this.estadoGeneralPerfectoEstado === 'si',
          elementos: this.estadoGeneralNoCumple
        },
        estadoMecanico: {
          perfectoEstado: this.estadoMecanicoPerfectoEstado === 'si',
          elementos: this.estadoMecanicoNoCumple
        },
        estadoSistemas: {
          perfectoEstado: this.estadoSistemasPerfectoEstado === 'si',
          elementos: this.estadoSistemasNoCumple
        }
      } : null,
      
      // 7) Confirmaciones (solo si no hay elementos en mal estado)
      confirmaciones: this.elementosMalEstado === 'no' ? {
        confirmacionInsegura: this.confirmacionInsegura,
        confirmacionInspeccion: this.confirmacionInspeccion
      } : null,
      
      // Metadatos
      fechaEnvio: new Date().toISOString(),
      timestamp: Date.now()
    };

    console.log('Preoperacional Data:', preoperacionalData);
    
    // Aquí harías el POST a la API
    // this.http.post('/api/preoperacional', preoperacionalData).subscribe(...)
    
    alert('Formulario preoperacional enviado exitosamente');
    
    // Opcional: limpiar formulario después del envío
    // this.limpiarFormulario();
  }

  // Métodos para manejar estado perfecto
  onDocumentacionPerfectoEstadoChange(value: string): void {
    this.documentacionPerfectoEstado = value;
    if (value === 'si') {
      this.documentacionNoVigente = [];
    }
  }

  onEstadoGeneralPerfectoEstadoChange(value: string): void {
    this.estadoGeneralPerfectoEstado = value;
    if (value === 'si') {
      this.estadoGeneralNoCumple = [];
    }
  }

  onEstadoMecanicoPerfectoEstadoChange(value: string): void {
    this.estadoMecanicoPerfectoEstado = value;
    if (value === 'si') {
      this.estadoMecanicoNoCumple = [];
    }
  }

  onEstadoSistemasPerfectoEstadoChange(value: string): void {
    this.estadoSistemasPerfectoEstado = value;
    if (value === 'si') {
      this.estadoSistemasNoCumple = [];
    }
  }

  // Métodos para manejar checkboxes individuales
  toggleDocumentacion(item: string, event: any): void {
    if (this.documentacionPerfectoEstado === 'si') {
      event.target.checked = false;
      return;
    }
    if (event.target.checked) {
      if (!this.documentacionNoVigente.includes(item)) {
        this.documentacionNoVigente.push(item);
      }
    } else {
      const index = this.documentacionNoVigente.indexOf(item);
      if (index > -1) {
        this.documentacionNoVigente.splice(index, 1);
      }
    }
  }

  isDocumentacionSelected(item: string): boolean {
    return this.documentacionNoVigente.includes(item);
  }

  toggleEstadoGeneral(item: string, event: any): void {
    if (this.estadoGeneralPerfectoEstado === 'si') {
      event.target.checked = false;
      return;
    }
    if (event.target.checked) {
      if (!this.estadoGeneralNoCumple.includes(item)) {
        this.estadoGeneralNoCumple.push(item);
      }
    } else {
      const index = this.estadoGeneralNoCumple.indexOf(item);
      if (index > -1) {
        this.estadoGeneralNoCumple.splice(index, 1);
      }
    }
  }

  isEstadoGeneralSelected(item: string): boolean {
    return this.estadoGeneralNoCumple.includes(item);
  }

  toggleEstadoMecanico(item: string, event: any): void {
    if (this.estadoMecanicoPerfectoEstado === 'si') {
      event.target.checked = false;
      return;
    }
    if (event.target.checked) {
      if (!this.estadoMecanicoNoCumple.includes(item)) {
        this.estadoMecanicoNoCumple.push(item);
      }
    } else {
      const index = this.estadoMecanicoNoCumple.indexOf(item);
      if (index > -1) {
        this.estadoMecanicoNoCumple.splice(index, 1);
      }
    }
  }

  isEstadoMecanicoSelected(item: string): boolean {
    return this.estadoMecanicoNoCumple.includes(item);
  }

  toggleEstadoSistemas(item: string, event: any): void {
    if (this.estadoSistemasPerfectoEstado === 'si') {
      event.target.checked = false;
      return;
    }
    if (event.target.checked) {
      if (!this.estadoSistemasNoCumple.includes(item)) {
        this.estadoSistemasNoCumple.push(item);
      }
    } else {
      const index = this.estadoSistemasNoCumple.indexOf(item);
      if (index > -1) {
        this.estadoSistemasNoCumple.splice(index, 1);
      }
    }
  }

  isEstadoSistemasSelected(item: string): boolean {
    return this.estadoSistemasNoCumple.includes(item);
  }

  // Limpiar formulario
  limpiarFormulario(): void {
    if (confirm('¿Está seguro de que desea limpiar el formulario? Se perderán todos los datos.')) {
      this.preoperacionalForm.reset();
      this.conoceCampana = '';
      this.documentacionVigente = '';
      this.estadoGeneralVehiculo = '';
      this.estadoSistemasAccesorios = '';
      this.elementosMalEstado = '';
      this.confirmacionInsegura = '';
      this.confirmacionInspeccion = '';
      
      // Limpiar arrays
      this.documentacionNoVigente = [];
      this.estadoGeneralNoCumple = [];
      this.estadoMecanicoNoCumple = [];
      this.estadoSistemasNoCumple = [];
      
      // Limpiar estados perfectos
      this.documentacionPerfectoEstado = '';
      this.estadoGeneralPerfectoEstado = '';
      this.estadoMecanicoPerfectoEstado = '';
      this.estadoSistemasPerfectoEstado = '';
      
      // Limpiar salud
      this.saludItems.forEach(item => {
        item.respuesta = '';
      });
    }
  }
}