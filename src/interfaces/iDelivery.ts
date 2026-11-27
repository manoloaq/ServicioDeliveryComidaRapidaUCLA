export interface iDelivery {

    onNuevoEnvio(callback: () => void): void;
    reportar(datos: {
        numeroGuia: string;
        montoPedido: number;
        tiempoEstimado: number;

        totalEnviosPorMotos: number;
        totalEnviosPorBicis: number;
        promedioCostoDeEnvios: number;
        promedioTiempoEntregaBici: number;
        promedioTiempo: number;
    }): void;
}
