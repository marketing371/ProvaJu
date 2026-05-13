export interface Articolo {
  codice: string;
  descrizione: string;
  // Altri campi da Zeus...
}

export interface Listino {
  id: string;
  codiceCliente: string;
  // ...
}

export interface OrdineInput {
  cliente: string;
  righe: Array<{ codiceArticolo: string; quantita: number }>;
}

export interface OrdineResponse {
  success: boolean;
  idOrdineZeus?: string;
  error?: string;
}

export interface StatoOrdine {
  id: string;
  stato: string;
}

export interface CaricoProduzione {
  // ...
}