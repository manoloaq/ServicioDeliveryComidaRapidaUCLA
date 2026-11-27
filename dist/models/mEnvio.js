// CLASE MENOR BASE — mEnvio.ts
export class mEnvio {
    _numeroGuia = "";
    _montoPedido = 0;
    constructor({ numeroGuia, montoPedido, }) {
        this._numeroGuia = numeroGuia.trim();
        this._montoPedido = +montoPedido;
    }
    set numeroGuia(value) {
        this._numeroGuia = value.trim();
    }
    get numeroGuia() {
        return this._numeroGuia;
    }
    set montoPedido(value) {
        this._montoPedido = +value;
    }
    get montoPedido() {
        return this._montoPedido;
    }
    get costoEnvioDeGuia() {
        return 2;
    }
    get tiempoBase() {
        return 10;
    }
}
//# sourceMappingURL=mEnvio.js.map