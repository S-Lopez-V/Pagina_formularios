import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

interface UploadedFile {
  file: File;
  name: string;
  size: number;
  type: string;
}

interface GastoRegistrado {
  id: string;
  placa: string;
  fechaGasto: string;
  tipoGasto: string;
  descripcion: string;
  proveedor: string;
  valorGasto: number;
  formaPago: string;
  numeroFactura?: string;
  fechaVencimiento?: string;
  kilometrajeAnterior?: number;
  proximoMantenimiento?: number;
  observaciones?: string;
  documentos: UploadedFile[];
  fechaCreacion: string;
  timestamp: number;
}

@Component({
  selector: 'app-gastos-mantenimiento',
  templateUrl: './gastos-mantenimiento.component.html',
  styleUrls: ['./gastos-mantenimiento.component.css']
})
export class GastosMantenimientoComponent implements OnInit {

  gastosForm: FormGroup;
  uploadedFiles: UploadedFile[] = [];
  isDragOver: boolean = false;
  gastosRegistrados: GastoRegistrado[] = [];

  constructor(private fb: FormBuilder) {
    this.gastosForm = this.fb.group({
      placa: ['', [Validators.required, Validators.pattern(/^[A-Z]{3}[0-9]{2}[A-Z]$/)]],
      kilometraje: ['', Validators.required],
      fechaGasto: ['', Validators.required],
      tipoGasto: ['', Validators.required],
      descripcion: ['', Validators.required],
      proveedor: ['', Validators.required],
      valorGasto: ['', [Validators.required, Validators.min(0.01)]],
      formaPago: ['', Validators.required],
      numeroFactura: [''],
      fechaVencimiento: [''],
      kilometrajeAnterior: [''],
      proximoMantenimiento: [''],
      observaciones: ['']
    });
  }

  ngOnInit(): void {
    // Establecer fecha actual
    const today = new Date().toISOString().split('T')[0];
    this.gastosForm.patchValue({ fechaGasto: today });
    
    // Inicializar gastos vacíos - los gastos inician en 0
    this.gastosRegistrados = [];
    
    // Cargar gastos desde localStorage si existen
    this.cargarGastosDesdeStorage();
  }

  // Cargar gastos desde localStorage
  cargarGastosDesdeStorage(): void {
    const gastosGuardados = localStorage.getItem('gastosMantenimiento');
    if (gastosGuardados) {
      try {
        const gastos = JSON.parse(gastosGuardados);
        // Convertir documentos de vuelta a objetos File si es necesario
        this.gastosRegistrados = gastos.map((gasto: any) => ({
          ...gasto,
          documentos: gasto.documentos || []
        }));
      } catch (error) {
        console.error('Error al cargar gastos desde localStorage:', error);
        this.gastosRegistrados = [];
      }
    }
  }

  // Guardar gastos en localStorage
  guardarGastosEnStorage(): void {
    try {
      // Convertir documentos a un formato serializable (solo guardar metadatos)
      const gastosParaGuardar = this.gastosRegistrados.map(gasto => ({
        ...gasto,
        documentos: (gasto.documentos || []).map((doc: any) => {
          // Si ya es un objeto con metadatos, devolverlo tal cual
          if (doc.name && !(doc instanceof File)) {
            return doc;
          }
          // Si es un objeto File, extraer solo metadatos
          return {
            name: doc.name,
            size: doc.size,
            type: doc.type
          };
        })
      }));
      localStorage.setItem('gastosMantenimiento', JSON.stringify(gastosParaGuardar));
    } catch (error) {
      console.error('Error al guardar gastos en localStorage:', error);
    }
  }

  // Manejar entrada de placa - convertir a mayúsculas automáticamente
  onPlacaInput(event: any): void {
    const value = event.target.value.toUpperCase();
    event.target.value = value;
    this.gastosForm.get('placa')?.setValue(value);
  }

  // Manejo de archivos
  triggerFileInput(): void {
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    fileInput.click();
  }

  onFileSelected(event: any): void {
    const files = event.target.files;
    this.handleFiles(files);
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;
    const files = event.dataTransfer?.files;
    if (files) {
      this.handleFiles(files);
    }
  }

  handleFiles(files: FileList): void {
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (this.validateFile(file)) {
        this.createFilePreview(file);
      }
    }
  }

  validateFile(file: File): boolean {
    const maxSize = 5 * 1024 * 1024; // 5MB
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
    
    if (file.size > maxSize) {
      alert(`El archivo ${file.name} es demasiado grande. Máximo 5MB.`);
      return false;
    }
    
    if (!allowedTypes.includes(file.type)) {
      alert(`El archivo ${file.name} no es un tipo válido. Solo PDF, JPG, PNG.`);
      return false;
    }
    
    return true;
  }

  createFilePreview(file: File): void {
    const uploadedFile: UploadedFile = {
      file: file,
      name: file.name,
      size: file.size,
      type: file.type
    };
    this.uploadedFiles.push(uploadedFile);
  }

  removeDocument(index: number): void {
    this.uploadedFiles.splice(index, 1);
  }

  getFileIcon(fileType: string): string {
    if (fileType.includes('pdf')) return '📄';
    if (fileType.includes('image')) return '🖼️';
    return '📎';
  }

  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  // Validación del formulario
  isFormValid(): boolean {
    return this.gastosForm.valid;
  }

  // Calcular progreso del formulario
  getFormProgress(): number {
    let progress = 0;
    const totalSteps = 5;
    
    // Información de la motocicleta
    if (this.gastosForm.get('placa')?.value && this.gastosForm.get('kilometraje')?.value) {
      progress += 1;
    }
    
    // Información del gasto
    if (this.gastosForm.get('fechaGasto')?.value && 
        this.gastosForm.get('tipoGasto')?.value && 
        this.gastosForm.get('descripcion')?.value && 
        this.gastosForm.get('proveedor')?.value) {
      progress += 1;
    }
    
    // Información financiera
    if (this.gastosForm.get('valorGasto')?.value && this.gastosForm.get('formaPago')?.value) {
      progress += 1;
    }
    
    // Detalles técnicos (opcional)
    if (this.gastosForm.get('kilometrajeAnterior')?.value || 
        this.gastosForm.get('proximoMantenimiento')?.value || 
        this.gastosForm.get('observaciones')?.value) {
      progress += 1;
    }
    
    // Documentos (opcional)
    if (this.uploadedFiles.length > 0) {
      progress += 1;
    }
    
    return Math.round((progress / totalSteps) * 100);
  }

  // Envío del formulario
  onSubmit(): void {
    if (!this.isFormValid()) {
      alert('Por favor complete todos los campos requeridos.');
      return;
    }

    const formData = this.gastosForm.value;
    const nuevoGasto: GastoRegistrado = {
      id: Date.now().toString(),
      placa: formData.placa,
      fechaGasto: formData.fechaGasto,
      tipoGasto: formData.tipoGasto,
      descripcion: formData.descripcion,
      proveedor: formData.proveedor,
      valorGasto: formData.valorGasto,
      formaPago: formData.formaPago,
      numeroFactura: formData.numeroFactura,
      fechaVencimiento: formData.fechaVencimiento,
      kilometrajeAnterior: formData.kilometrajeAnterior,
      proximoMantenimiento: formData.proximoMantenimiento,
      observaciones: formData.observaciones,
      documentos: [...this.uploadedFiles],
      fechaCreacion: new Date().toISOString(),
      timestamp: Date.now()
    };

    this.gastosRegistrados.push(nuevoGasto);
    console.log('Gasto Registrado:', nuevoGasto);
    
    // Guardar en localStorage
    this.guardarGastosEnStorage();
    
    // Aquí harías el POST a la API
    // this.http.post('/api/gastos-mantenimiento', nuevoGasto).subscribe(...)
    
    alert('Gasto de mantenimiento registrado exitosamente');
    this.limpiarFormulario();
  }

  // Calcular total de gastos
  getTotalGastos(): number {
    if (!this.gastosRegistrados || this.gastosRegistrados.length === 0) {
      return 0;
    }
    return this.gastosRegistrados.reduce((total, gasto) => {
      const valor = Number(gasto.valorGasto) || 0;
      return total + valor;
    }, 0);
  }

  // Calcular promedio de gastos
  getPromedioGastos(): number {
    if (this.gastosRegistrados.length === 0) return 0;
    return this.getTotalGastos() / this.gastosRegistrados.length;
  }

  // Limpiar formulario
  limpiarFormulario(): void {
    if (confirm('¿Está seguro de que desea limpiar el formulario? Se perderán todos los datos.')) {
      this.gastosForm.reset();
      this.uploadedFiles = [];
      
      // Restablecer fecha actual
      const today = new Date().toISOString().split('T')[0];
      this.gastosForm.patchValue({ fechaGasto: today });
    }
  }

  // Cancelar formulario
  cancelarFormulario(): void {
    if (confirm('¿Está seguro de que desea cancelar? Se perderán todos los cambios.')) {
      this.limpiarFormulario();
    }
  }
}