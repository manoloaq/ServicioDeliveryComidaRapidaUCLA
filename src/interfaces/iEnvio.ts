export interface iEnvio {
  tipoEnvio: "Moto" | "Bici";
  get numeroGuia(): string;
  get montoPedido(): number;
  get distancia(): number;
  get bolsoTermico(): boolean;
  get horaPico(): boolean;
  get tiempoEntregaMin(): number;
  onCancelar(callback: () => void): void;
  onAceptar(callback: () => void): void;
  mostrar(): void;
  ocultar(): void;
}