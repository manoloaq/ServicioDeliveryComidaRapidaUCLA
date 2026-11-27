// CLASE MENOR BASE — mEnvio.ts

export abstract class mEnvio {
    protected _numeroGuia: string = "";
    protected _montoPedido: number = 0;

    constructor({ 
        numeroGuia, 
        montoPedido,
    }: {
        numeroGuia: string;
        montoPedido: number;
    }) {
        this._numeroGuia = numeroGuia.trim();
        this._montoPedido = +montoPedido;
    }
    set numeroGuia(value: string) {
        this._numeroGuia = value.trim();
    }
    get numeroGuia(): string {
        return this._numeroGuia;
    }
    set montoPedido(value: number) {
        this._montoPedido = +value;
    }
    get montoPedido(): number {
        return this._montoPedido;
    }
    protected get costoEnvioDeGuia(): number {
        return 2;
    }
    abstract calcularCostoEnvioDeGuia(): number;

    protected get tiempoBase(): number {
        return 10;
    }
    abstract tiempoEstimado(): number;
}