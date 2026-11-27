import { mMoto } from "../models/mMoto.js";
import { mBici } from "../models/mBici.js";
export default class cEnvio {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        this.vista.onCancelar(() => this.btCancelarOnClick());
        this.vista.onAceptar(() => this.btAceptarOnClick());
    }
    solicitarEnvio(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnClick() {
        let envio;
        if (this.vista.tipoEnvio === "Moto") {
            envio = new mMoto({
                numeroGuia: this.vista.numeroGuia,
                montoPedido: this.vista.montoPedido,
                distancia: this.vista.distancia,
            });
        }
        else {
            envio = new mBici({
                numeroGuia: this.vista.numeroGuia,
                montoPedido: this.vista.montoPedido,
                bolsoTermico: this.vista.bolsoTermico,
                horaPico: this.vista.horaPico,
                tiempoEntregaMin: this.vista.tiempoEntregaMin,
            });
        }
        this.callback(envio);
        this.vista.ocultar();
    }
}
//# sourceMappingURL=cEnvio.js.map