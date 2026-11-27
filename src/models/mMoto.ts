// CLASE MENOR DERIVADA — mMoto.ts
import { mEnvio } from "./mEnvio.js";

export class mMoto extends mEnvio {
    private _distancia: number = 0;

    constructor({
        numeroGuia,
        montoPedido,
        distancia,
    }: {
        numeroGuia: string;
        montoPedido: number;
        distancia: number;
    }) {
        super({ numeroGuia, montoPedido });
        this._distancia = distancia;
    }
    set distancia(value: number) {
        this._distancia = +value;
    }
    get distancia(): number {
        return this._distancia;
    }
    override calcularCostoEnvioDeGuia(): number {
        return this.costoEnvioDeGuia
        + (this.distancia * 0.50) 
        - (this.montoPedido > 25 ? 1.50 : 0);
    }
    override tiempoEstimado(): number {
        return this.tiempoBase
        + (this.distancia * 1.50)
        - (this.montoPedido > 25 ? 2 : 0)
    }
}
