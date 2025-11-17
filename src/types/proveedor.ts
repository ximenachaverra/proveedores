export interface Proveedor {
  id: number;
  nombre: string;
  tipoPersona: 'Jurídica' | 'Natural';
  nit: string;
  tipoDocumento: string;
  documento: string;
  telefono: string;
  email: string;
  ciudad: string;
  direccion: string;
  nombreContacto: string;
  telefonoContacto: string;
  productos: string[];
  terminosPago: string;
  observaciones: string;
  descuento: number;
  estado: 'ACTIVO' | 'INACTIVO';
  totalCompras: number;
  iniciales: string;
}

export interface ProveedorFormData extends Omit<Proveedor, 'id' | 'iniciales'> {
  id?: number;
}