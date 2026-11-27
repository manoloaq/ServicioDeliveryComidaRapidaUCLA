import { iEnvio } from "../interfaces/iEnvio.js";
import { mEnvio } from "../models/mEnvio.js";
import { mMoto } from "../models/mMoto.js";
import { mBici } from "../models/mBici.js";

export default class cEnvio {
    private vista: iEnvio;
    private callback!: (envio: mEnvio | null) => void;
    constructor(vista: iEnvio) {
        this.vista = vista;
        this.vista.onCancelar(() => this.btCancelarOnClick());
        this.vista.onAceptar(() => this.btAceptarOnClick());
    }
    solicitarEnvio(callback: (envio: mEnvio | null) => void) {
        this.callback = callback;
        this.vista.mostrar();
    }
    private btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
    private btAceptarOnClick() {
        let envio: mEnvio;

        if (this.vista.tipoEnvio === "Moto") {
            envio = new mMoto({
                numeroGuia: this.vista.numeroGuia,
                montoPedido: this.vista.montoPedido,
                distancia: this.vista.distancia,
            });
        } else {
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
