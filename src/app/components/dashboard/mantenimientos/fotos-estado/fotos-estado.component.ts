import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

interface UploadedFile {
  file: File;
  name: string;
  size: number;
  preview: string;
  category: string;
}

interface CategoriaFoto {
  id: string;
  nombre: string;
  icono: string;
}

@Component({
  selector: 'app-fotos-estado',
  templateUrl: './fotos-estado.component.html',
  styleUrls: ['./fotos-estado.component.css']
})
export class FotosEstadoComponent implements OnInit {

  fotosForm: FormGroup;
  uploadedFiles: UploadedFile[] = [];
  isDragOver: boolean = false;

  categoriasFotos: CategoriaFoto[] = [
    { id: 'general', nombre: 'Vista General', icono: '🏍️' },
    { id: 'motor', nombre: 'Motor', icono: '⚙️' },
    { id: 'llantas', nombre: 'Llantas', icono: '🛞' },
    { id: 'frenos', nombre: 'Frenos', icono: '🛑' },
    { id: 'luces', nombre: 'Luces', icono: '💡' },
    { id: 'carroceria', nombre: 'Carrocería', icono: '🔧' },
    { id: 'interior', nombre: 'Interior', icono: '🪑' },
    { id: 'documentos', nombre: 'Documentos', icono: '📄' }
  ];

  constructor(private fb: FormBuilder) {
    this.fotosForm = this.fb.group({
      placa: ['', [Validators.required, Validators.pattern(/^[A-Z]{3}[0-9]{2}[A-Z]$/)]],
      kilometraje: ['', Validators.required],
      fechaInspeccion: ['', Validators.required],
      inspector: ['', Validators.required],
      observaciones: ['']
    });
  }

  ngOnInit(): void {
    // Establecer fecha actual
    const today = new Date().toISOString().split('T')[0];
    this.fotosForm.patchValue({ fechaInspeccion: today });
  }

  // Manejar entrada de placa - convertir a mayúsculas automáticamente
  onPlacaInput(event: any): void {
    const value = event.target.value.toUpperCase();
    event.target.value = value;
    this.fotosForm.get('placa')?.setValue(value);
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
      if (this.validateFile(file) && this.uploadedFiles.length < 10) {
        this.createFilePreview(file);
      }
    }
  }

  validateFile(file: File): boolean {
    const maxSize = 10 * 1024 * 1024; // 10MB
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    
    if (file.size > maxSize) {
      alert(`El archivo ${file.name} es demasiado grande. Máximo 10MB.`);
      return false;
    }
    
    if (!allowedTypes.includes(file.type)) {
      alert(`El archivo ${file.name} no es un tipo válido. Solo JPG, PNG, WEBP.`);
      return false;
    }
    
    return true;
  }

  createFilePreview(file: File): void {
    const reader = new FileReader();
    reader.onload = (e: any) => {
      const uploadedFile: UploadedFile = {
        file: file,
        name: file.name,
        size: file.size,
        preview: e.target.result,
        category: 'general' // Categoría por defecto
      };
      this.uploadedFiles.push(uploadedFile);
    };
    reader.readAsDataURL(file);
  }

  removePhoto(index: number): void {
    this.uploadedFiles.splice(index, 1);
  }

  getPhotosByCategory(categoryId: string): UploadedFile[] {
    return this.uploadedFiles.filter(file => file.category === categoryId);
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
    if (this.fotosForm.invalid) return false;
    if (this.uploadedFiles.length === 0) return false;
    return true;
  }

  // Calcular progreso del formulario
  getFormProgress(): number {
    let progress = 0;
    const totalSteps = 4;
    
    // Información de la motocicleta
    if (this.fotosForm.get('placa')?.value && 
        this.fotosForm.get('kilometraje')?.value && 
        this.fotosForm.get('fechaInspeccion')?.value && 
        this.fotosForm.get('inspector')?.value) {
      progress += 1;
    }
    
    // Fotos subidas
    if (this.uploadedFiles.length > 0) progress += 1;
    
    // Categorización (opcional)
    if (this.uploadedFiles.length > 0) progress += 1;
    
    // Observaciones (opcional)
    if (this.fotosForm.get('observaciones')?.value) progress += 1;
    
    return Math.round((progress / totalSteps) * 100);
  }

  // Envío del formulario
  onSubmit(): void {
    if (!this.isFormValid()) {
      alert('Por favor complete todos los campos requeridos y suba al menos una foto.');
      return;
    }

    const formData = this.fotosForm.value;
    const fotosData = {
      placa: formData.placa,
      kilometraje: formData.kilometraje,
      fechaInspeccion: formData.fechaInspeccion,
      inspector: formData.inspector,
      observaciones: formData.observaciones,
      fotos: this.uploadedFiles.map(file => ({
        nombre: file.name,
        tamaño: file.size,
        categoria: file.category,
        preview: file.preview
      })),
      fechaCreacion: new Date().toISOString(),
      timestamp: Date.now()
    };

    console.log('Fotos de Estado Data:', fotosData);
    
    // Aquí harías el POST a la API
    // this.http.post('/api/fotos-estado', fotosData).subscribe(...)
    
    alert('Fotos de estado guardadas exitosamente');
  }

  // Limpiar formulario
  limpiarFormulario(): void {
    if (confirm('¿Está seguro de que desea limpiar el formulario? Se perderán todos los datos.')) {
      this.fotosForm.reset();
      this.uploadedFiles = [];
      
      // Restablecer fecha actual
      const today = new Date().toISOString().split('T')[0];
      this.fotosForm.patchValue({ fechaInspeccion: today });
    }
  }

  // Cancelar formulario
  cancelarFormulario(): void {
    if (confirm('¿Está seguro de que desea cancelar? Se perderán todos los cambios.')) {
      this.limpiarFormulario();
    }
  }
}