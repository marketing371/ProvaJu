import {
  Articolo,
  Listino,
  OrdineInput,
  OrdineResponse,
  StatoOrdine,
  CaricoProduzione,
} from './types';

export class ZeusClient {
  private baseUrl: string;
  private auth: { login: string; password?: string };

  constructor(baseUrl: string, login: string, password?: string) {
    this.baseUrl = baseUrl;
    this.auth = { login, password };
  }

  async getArticoli(filtro?: string): Promise<Articolo[]> {
    // Mock
    return [];
  }

  async getListino(id: string, codiceCliente: string): Promise<Listino> {
    // Mock
    return { id, codiceCliente } as Listino;
  }

  async getDisponibilita(codiceArticolo: string): Promise<number> {
    // Mock
    return 100;
  }

  async creaOrdine(ordine: OrdineInput): Promise<OrdineResponse> {
    // Mock
    return { success: true, idOrdineZeus: 'Z123' };
  }

  async getStatoOrdine(id: string): Promise<StatoOrdine> {
    // Mock
    return { id, stato: 'CONFERMATO' };
  }

  async getCarichiProduzione(): Promise<CaricoProduzione[]> {
    // Mock
    return [];
  }
}