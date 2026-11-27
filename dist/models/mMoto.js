// CLASE MENOR DERIVADA — mMoto.ts
import { mEnvio } from "./mEnvio.js";
export class mMoto extends mEnvio {
    _distancia = 0;
    constructor({ numeroGuia, montoPedido, distancia, }) {
        super({ numeroGuia, montoPedido });
        this._distancia = distancia;
    }
    set distancia(value) {
        this._distancia = +value;
    }
    get distancia() {
        return this._distancia;
    }
    calcularCostoEnvioDeGuia() {
        return this.costoEnvioDeGuia
            + (this.distancia * 0.50)
            - (this.montoPedido > 25 ? 1.50 : 0);
    }
    tiempoEstimado() {
        return this.tiempoBase
            + (this.distancia * 1.50)
            - (this.montoPedido > 25 ? 2 : 0);
    }
}
//# sourceMappingURL=mMoto.js.map