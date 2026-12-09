import { useEffect, useState } from "react";
import "./App.css";

const initialClients = [
  {
    id: "cli-1048",
    name: "Auto Peças Horizonte Ltda.",
    clientCode: "1048",
    sellerCode: "V-021",
    city: "Campinas",
    purchaseDate: "18/11/2026",
    items: [
      { name: "Pchoque GM s10 DT Preto Liso Loma", quantity: 2 },
      { name: "Farol Chevrolet S10 2017/2020", quantity: 1 },
    ],
  },
  {
    id: "cli-2093",
    name: "Comercial São Jorge Autopeças",
    clientCode: "2093",
    sellerCode: "V-014",
    city: "Ribeirão Preto",
    purchaseDate: "02/12/2026",
    items: [
      { name: "Retrovisor Fiat Strada com controle", quantity: 3 },
      { name: "Grade dianteira VW Gol G6 preta", quantity: 1 },
    ],
  },
  {
    id: "cli-0871",
    name: "Peças & Cia. do Vale",
    clientCode: "0871",
    sellerCode: "V-032",
    city: "São José dos Campos",
    purchaseDate: "25/10/2026",
    items: [
      { name: "Lanterna traseira Ford Ka 2015", quantity: 2 },
      { name: "Para-lama Renault Sandero esquerdo", quantity: 1 },
    ],
  },
  {
    id: "cli-3156",
    name: "Norte Sul Peças Automotivas",
    clientCode: "3156",
    sellerCode: "V-008",
    city: "Sorocaba",
    purchaseDate: "11/11/2026",
    items: [
      { name: "Capô Hyundai HB20 2020", quantity: 1 },
      { name: "Grade Chevrolet Onix cromada", quantity: 2 },
    ],
  },
  {
    id: "cli-4420",
    name: "Auto Peças Nova Era",
    clientCode: "4420",
    sellerCode: "V-018",
    city: "Paulínia",
    purchaseDate: "06/12/2026",
    items: [
      { name: "Radiador Chevrolet Corsa 2008", quantity: 1 },
      { name: "Mangueira superior do radiador", quantity: 2 },
    ],
  },
  {
    id: "cli-5640",
    name: "ASSOCIAÇÃO GESTÃO VEICULAR UNIVERSO",
    clientCode: "3740601",
    sellerCode: "V-033",
    city: "BELO HORIZONTE",
    purchaseDate: "03/12/2026",
    items: [{ name: "Produto selecionado", quantity: 2 }],
  },
  {
    id: "cli-5682",
    name: "AUTO VALEY CLASS E SERVICES LTDA ME",
    clientCode: "343660",
    sellerCode: "V-027",
    city: "PETROLINA",
    purchaseDate: "03/12/2026",
    items: [{ name: "Produto selecionado", quantity: 1 }],
  },
  {
    id: "cli-5693",
    name: "Ana Claudia Silva Alencar",
    clientCode: "7717988",
    sellerCode: "V-012",
    city: "PETROLINA",
    purchaseDate: "03/12/2026",
    items: [{ name: "Produto selecionado", quantity: 1 }],
  },
  {
    id: "cli-5733",
    name: "Antonio I. Klac",
    clientCode: "5843052",
    sellerCode: "V-019",
    city: "PETROLINA",
    purchaseDate: "03/12/2026",
    items: [{ name: "Produto selecionado", quantity: 2 }],
  },
  {
    id: "cli-6089",
    name: "CLELSON DAMASCENO",
    clientCode: "4372134",
    sellerCode: "V-016",
    city: "PETROLINA",
    purchaseDate: "03/12/2026",
    items: [{ name: "Produto selecionado", quantity: 2 }],
  },
  {
    id: "cli-6182",
    name: "CORPO DE BOMBEIROS MILITAR DA BAHIA",
    clientCode: "3268485",
    sellerCode: "V-022",
    city: "SALVADOR",
    purchaseDate: "03/12/2026",
    items: [{ name: "Produto selecionado", quantity: 4 }],
  },
  {
    id: "cli-6206",
    name: "EDELSON CONSTANTINO SILVA",
    clientCode: "3415860",
    sellerCode: "V-014",
    city: "PETROLINA",
    purchaseDate: "03/12/2026",
    items: [{ name: "Produto selecionado", quantity: 2 }],
  },
  {
    id: "cli-6483",
    name: "Felícia da Silva Santos",
    clientCode: "7744747",
    sellerCode: "V-031",
    city: "PETROLINA",
    purchaseDate: "03/12/2026",
    items: [{ name: "Produto selecionado", quantity: 2 }],
  },
  {
    id: "cli-6556",
    name: "Francisco Expedito Dos Santos",
    clientCode: "5582626",
    sellerCode: "V-026",
    city: "PETROLINA",
    purchaseDate: "03/12/2026",
    items: [{ name: "Produto selecionado", quantity: 3 }],
  },
  {
    id: "cli-6500",
    name: "Francisco Expedito Dos Santos",
    clientCode: "5582626",
    sellerCode: "V-026",
    city: "PETROLINA",
    purchaseDate: "03/12/2026",
    items: [{ name: "Produto selecionado", quantity: 2 }],
  },
  {
    id: "cli-6158",
    name: "Jairo E. A. Silva",
    clientCode: "4299066",
    sellerCode: "V-020",
    city: "PETROLINA",
    purchaseDate: "03/12/2026",
    items: [{ name: "Produto selecionado", quantity: 1 }],
  },
];

const lessonActions = {
  retirada: [
    "Abra Vendas e escolha Coleta de Vendas.",
    "Escolha Retirada do Cliente.",
    "Clique em cinco vendas diferentes e pressione F5 para consultar cada pedido.",
  ],
  varejo: [
    "Abra Vendas e escolha Coleta de Vendas.",
    "Selecione uma venda e pressione Liberar p/ vendedor.",
    "Pressione Consultar e identifique a listagem em destaque.",
  ],
};

const collectionTypes = [
  "Retirada do Cliente",
  "retirada pelo cliente",
  "varejo",
  "serviço express",
  "serviço movel",
  "transportadora",
  "rota fixa",
];

const clientsByCollectionType = {
  "Retirada do Cliente": initialClients,
  "retirada pelo cliente": [
    {
      id: "rpc-501",
      name: "Auto Peças Avenida",
      clientCode: "501",
      sellerCode: "V-019",
      city: "Jundiaí",
      purchaseDate: "03/12/2026",
      items: [{ name: "Para-choque dianteiro Fiat Uno Way", quantity: 1 }],
    },
  ],
  varejo: [
    {
      id: "var-601",
      name: "Auto Center Central",
      clientCode: "601",
      sellerCode: "V-005",
      city: "Americana",
      purchaseDate: "01/12/2026",
      items: [{ name: "Palheta limpador universal", quantity: 2 }],
    },
  ],
  "serviço express": [],
  "serviço movel": [],
  transportadora: [],
  "rota fixa": [],
};

function App() {
  const [isVarejoLesson, setIsVarejoLesson] = useState(false);
  const [salesMenuOpen, setSalesMenuOpen] = useState(false);
  const [collectionOpened, setCollectionOpened] = useState(false);
  const [collectionType, setCollectionType] = useState("");
  const [selectedClientId, setSelectedClientId] = useState(null);
  const [f5ClientId, setF5ClientId] = useState(null);
  const [clickedClientIds, setClickedClientIds] = useState([]);
  const [viewedClientIds, setViewedClientIds] = useState([]);
  const [justReleasedClientId, setJustReleasedClientId] = useState(null);
  const [orangeSelectedClientId, setOrangeSelectedClientId] = useState(null);
  const [checkedClientIds, setCheckedClientIds] = useState([]);
  const [productsOpen, setProductsOpen] = useState(false);
  const [completionNoticeDismissed, setCompletionNoticeDismissed] =
    useState(false);

  const activeCollectionType = isVarejoLesson
    ? "varejo"
    : "Retirada do Cliente";
  const activeLessonActions = isVarejoLesson
    ? lessonActions.varejo
    : lessonActions.retirada;
  const visibleClients = clientsByCollectionType[collectionType] ?? [];
  const selectedClient = visibleClients.find(
    (client) => client.id === selectedClientId,
  );
  const completedActions = [
    collectionOpened,
    collectionType === activeCollectionType,
    isVarejoLesson
      ? Boolean(orangeSelectedClientId)
      : clickedClientIds.length >= 5 && viewedClientIds.length >= 5,
  ];
  const lessonComplete = completedActions.every(Boolean);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "F5") {
        event.preventDefault();
        if (
          collectionOpened &&
          collectionType === "Retirada do Cliente" &&
          f5ClientId
        ) {
          setSelectedClientId(f5ClientId);
          setProductsOpen(true);
          setViewedClientIds((current) =>
            current.includes(f5ClientId) ? current : [...current, f5ClientId],
          );
        }
      }
      if (event.key === "Escape") setProductsOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [collectionOpened, collectionType, f5ClientId]);

  function openCollection() {
    setCollectionOpened(true);
    setSalesMenuOpen(false);
  }

  function selectClient(clientId) {
    setSelectedClientId(clientId);
    setF5ClientId(clientId);
    setOrangeSelectedClientId(null);
    setClickedClientIds((current) =>
      current.includes(clientId) ? current : [...current, clientId],
    );
  }

  function toggleClientCheckbox(clientId) {
    selectClient(clientId);
    setCheckedClientIds((current) =>
      current.includes(clientId)
        ? current.filter((id) => id !== clientId)
        : [...current, clientId],
    );
  }

  function releaseSelectedClient() {
    if (selectedClient) {
      setJustReleasedClientId(selectedClient.id);
      setOrangeSelectedClientId(null);
    }
  }

  function consultSelectedClient() {
    if (!selectedClient) return;
    if (collectionType === "varejo" && justReleasedClientId) {
      setSelectedClientId(justReleasedClientId);
      setF5ClientId(justReleasedClientId);
      setOrangeSelectedClientId(justReleasedClientId);
      setJustReleasedClientId(null);
      setProductsOpen(false);
      return;
    }
    setProductsOpen(true);
  }

  function changeCollectionType(event) {
    setCollectionType(event.target.value);
    setSelectedClientId(null);
    setF5ClientId(null);
    setJustReleasedClientId(null);
    setOrangeSelectedClientId(null);
    setCheckedClientIds([]);
    setClickedClientIds([]);
    setViewedClientIds([]);
    setProductsOpen(false);
  }

  function openNextLesson() {
    setIsVarejoLesson(true);
    setCollectionOpened(false);
    setSalesMenuOpen(false);
    setCollectionType("");
    setSelectedClientId(null);
    setF5ClientId(null);
    setJustReleasedClientId(null);
    setOrangeSelectedClientId(null);
    setCheckedClientIds([]);
    setClickedClientIds([]);
    setViewedClientIds([]);
    setProductsOpen(false);
    setCompletionNoticeDismissed(false);
  }

  return (
    <main className="lesson-layout">
      <aside className="lesson-sidebar" aria-labelledby="lesson-title">
        <p className="section-label">Lição atual</p>
        <h1 id="lesson-title">
          {isVarejoLesson ? "Varejo" : "Retirada do Cliente"}
        </h1>
        <p className="lesson-description">
          {isVarejoLesson
            ? "Libere uma venda para o vendedor e use Consultar para identificar a listagem em destaque."
            : "Acesse Retirada do Cliente, escolha cinco vendas diferentes e consulte cada pedido usando F5."}
        </p>
        <section className="requirements" aria-labelledby="requirements-title">
          <h2 id="requirements-title">Para concluir esta lição</h2>
          <ul>
            {activeLessonActions.map((action, index) => (
              <li
                className={completedActions[index] ? "action-complete" : ""}
                key={action}
                aria-label={`${completedActions[index] ? "Concluído: " : ""}${action}`}
              >
                {action}
              </li>
            ))}
          </ul>
          {lessonComplete && (
            <p className="lesson-success" role="status">
              Lição completada!
            </p>
          )}
          {!isVarejoLesson && (
            <p className="lesson-progress">
              Pedidos consultados: {Math.min(viewedClientIds.length, 5)} de 5
            </p>
          )}
        </section>
        {lessonComplete && !isVarejoLesson && (
          <button
            className="lesson-next-button"
            onClick={openNextLesson}
            type="button"
          >
            <span>Varejo</span>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="m9 5 7 7-7 7" />
            </svg>
          </button>
        )}
      </aside>

      <section className="wms-workspace" aria-label="Sistema WMS emulado">
        <div className="wms-window">
          <header className="wms-titlebar">
            <div className="wms-app-icon" aria-hidden="true">
              ◆
            </div>
            <span>
              Sistema de Gerenciamento de Depósito (WMS) [4.33] - COLETOR LOGADO
            </span>
            <div className="window-controls" aria-hidden="true">
              <button type="button">_</button>
              <button type="button">□</button>
              <button type="button">×</button>
            </div>
          </header>

          <nav className="wms-menu" aria-label="Menu do WMS">
            <div className="sales-navigation">
              <button
                aria-expanded={salesMenuOpen}
                aria-haspopup="true"
                className="menu-link"
                onClick={() => setSalesMenuOpen((open) => !open)}
                type="button"
              >
                Vendas
              </button>
              {salesMenuOpen && (
                <div className="sales-menu" role="menu">
                  <button
                    onClick={openCollection}
                    role="menuitem"
                    type="button"
                  >
                    Coleta de Vendas
                  </button>
                </div>
              )}
            </div>
            <span>Cadastro</span>
            <span>Estoque</span>
            <span>Transferência</span>
            <span>Consultas</span>
            <span>Relatórios</span>
            <span>Janela</span>
            <span>PESQUISA DE JANELAS</span>
            <span>Favoritos</span>
          </nav>

          <div className="wms-feature-titlebar">
            <span className="feature-icon" aria-hidden="true">
              ▣
            </span>
            <strong>Coleta de Venda [11.10] - 31WMS014</strong>
            <div className="feature-window-controls" aria-hidden="true">
              <button type="button">_</button>
              <button type="button">□</button>
              <button type="button">×</button>
            </div>
          </div>

          <div
            className="wms-tabs"
            aria-label="Opções da janela Coleta de Venda"
          >
            <button className="wms-tab active" type="button">
              <span className="tab-icon">▣</span>
              Vendas
            </button>
            <button className="wms-tab" type="button">
              <span className="tab-icon">▤</span>
              Vendas de Onda
            </button>
            <button className="wms-tab" type="button">
              <span className="tab-icon green">◆</span>
              Definição da Coleta
            </button>
          </div>

          <div className="wms-controls">
            <label className="process-label">
              Tipo de processo:
              <select
                aria-label="Tipo de processo"
                onChange={changeCollectionType}
                value={collectionType}
              >
                <option disabled value="">
                  Selecione uma opção
                </option>
                {collectionTypes.map((type) => (
                  <option
                    disabled={type !== activeCollectionType}
                    key={type}
                    value={type}
                  >
                    {type}
                  </option>
                ))}
              </select>
            </label>

            <div className="process-filter">
              <label className="period-check">
                <input type="checkbox" /> Somente com roteiro no período
                selecionado
              </label>
              <span className="view-help">
                Para visualizar os itens da venda pressione a tecla &lt;F5&gt;
              </span>
            </div>

            <div className="date-filter">
              <input aria-label="Data inicial" defaultValue="07/12/2026" />
              <span>—</span>
              <input aria-label="Data final" defaultValue="07/12/2026" />
            </div>

            <button
              className="legacy-button consult-button"
              onClick={consultSelectedClient}
              type="button"
            >
              <span className="consult-icon">◉</span> Consultar
            </button>
            <button className="legacy-button collect" disabled type="button">
              <span className="collect-icon">♟</span> Coletar Venda
            </button>
            <button
              className="legacy-button release"
              disabled={!isVarejoLesson || !selectedClient}
              onClick={releaseSelectedClient}
              type="button"
            >
              Liberar p/ vendedor
            </button>
            <button
              className="legacy-button excel-button"
              type="button"
              aria-label="Exportar para Excel"
            >
              <svg
                className="excel-icon"
                aria-hidden="true"
                viewBox="0 0 20 20"
              >
                <rect
                  x="1"
                  y="2"
                  width="18"
                  height="16"
                  rx="1"
                  fill="#217346"
                />
                <rect x="3" y="4" width="10" height="12" fill="#fff" />
                <path
                  d="M3 7h10M3 10h10M3 13h10M7 4v12M10 4v12"
                  fill="none"
                  stroke="#217346"
                  strokeWidth="0.8"
                />
                <rect
                  x="11"
                  y="6"
                  width="7"
                  height="8"
                  rx="0.5"
                  fill="#185C37"
                />
                <path
                  d="m12.5 7.5 4 5m0-5-4 5"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="1.6"
                />
              </svg>
              Excel
            </button>
          </div>

          {collectionOpened ? (
            <div className="wms-grid-shell">
              {collectionType ? (
                <div className="table-scroll wms-table-scroll">
                  <table className="wms-grid">
                    <thead>
                      <tr>
                        <th>
                          <span className="visually-hidden">Selecionar</span>
                        </th>
                        <th>Coleta</th>
                        <th>Venda GVA</th>
                        <th>Qtd. Prod</th>
                        <th>Serviço Entrega</th>
                        <th>Previsão Retirada</th>
                        <th>Código</th>
                        <th>Cliente</th>
                        <th>Cidade</th>
                        <th>UF</th>
                        <th>Qtd. Prod.</th>
                        <th>Vend</th>
                      </tr>
                    </thead>
                    <tbody>
                      {visibleClients.map((client, index) => {
                        const isSelected = selectedClientId === client.id;
                        const isReleased = orangeSelectedClientId === client.id;
                        const saleCode = String(5676471 + index * 93);
                        return (
                          <tr
                            className={[
                              isSelected && "client-selected",
                              isReleased && "client-released-highlight",
                            ]
                              .filter(Boolean)
                              .join(" ")}
                            key={client.id}
                            onClick={() => selectClient(client.id)}
                          >
                            <td>
                              <input
                                aria-label={`Selecionar ${client.name}`}
                                checked={checkedClientIds.includes(client.id)}
                                onChange={() => toggleClientCheckbox(client.id)}
                                onClick={(event) => event.stopPropagation()}
                                type="checkbox"
                              />
                            </td>
                            <td>MG40</td>
                            <td>{saleCode}</td>
                            <td>
                              {String(index).padStart(2, "0")}/12/2026 15:
                              {String(51 - index).padStart(2, "0")}:49
                            </td>
                            <td>NÃO</td>
                            <td>{index % 4 === 0 ? "03/12/2026" : ""}</td>
                            <td>{client.clientCode}</td>
                            <td>{client.name}</td>
                            <td>{client.city}</td>
                            <td>
                              {client.city === "PETROLINA"
                                ? "PE"
                                : client.city === "SALVADOR"
                                  ? "BA"
                                  : client.city === "BELO HORIZONTE"
                                    ? "MG"
                                    : "SP"}
                            </td>
                            <td>
                              {client.items.reduce(
                                (total, item) => total + item.quantity,
                                0,
                              )}
                            </td>
                            <td>{client.sellerCode}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="wms-empty-grid">
                  Selecione um tipo de processo
                </div>
              )}
            </div>
          ) : (
            <div className="wms-empty-grid">Coleta de Vendas não aberta</div>
          )}

          {collectionOpened && (
            <footer className="wms-footer">
              <div className="wms-observation">
                <strong>Observação</strong>
                <div>
                  PLACA: T821G51 / SIMETRO: 2192980 / MEDIAJURA: TICKET LOG /
                </div>
                <div>PEDIDO: 21828880</div>
                <strong className="freight">
                  Tp Frete: FOB - PAGO PELO DESTINATÁRIO
                </strong>
              </div>
              <div className="wms-bottom-right">
                <fieldset className="wms-legend">
                  <legend>Pagamento</legend>
                  <div>
                    <strong>FATURA</strong>
                  </div>
                  <div>
                    <strong>Legenda:</strong>
                  </div>
                  <div>
                    <span className="legend-box yellow" /> Venda do atacado{" "}
                    <span className="legend-box red" /> Entrega Express / Venda
                    Conforme
                  </div>
                  <div>
                    <span className="legend-box blue" /> Estoque Insuficiente{" "}
                    <span className="legend-box green" /> Itens Pedido com
                    Quantidade
                  </div>
                  <div>
                    <span className="legend-box orange" /> Venda Atacado{" "}
                    <span className="legend-box cyan" /> Lista Alternativa
                  </div>
                </fieldset>
                <table className="totals-table">
                  <thead>
                    <tr>
                      <th>PROCESSO</th>
                      <th>TOTAL VENDAS</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>RETIRADA DO CLIENTE</td>
                      <td>31</td>
                    </tr>
                    <tr>
                      <td>VAREJO</td>
                      <td>24</td>
                    </tr>
                    <tr>
                      <td>ROTA FIXA</td>
                      <td>1</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </footer>
          )}
        </div>
      </section>

      {productsOpen && selectedClient && (
        <div className="modal-backdrop" onClick={() => setProductsOpen(false)}>
          <section
            aria-labelledby="products-title"
            aria-modal="true"
            className="products-window"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
          >
            <header className="products-window-header">
              <h2 id="products-title">Itens da venda</h2>
              <button
                className="close-button"
                onClick={() => setProductsOpen(false)}
                type="button"
              >
                Fechar
              </button>
            </header>
            <p className="products-client">{selectedClient.name}</p>
            <table className="products-table">
              <thead>
                <tr>
                  <th>Produto</th>
                  <th>Quantidade</th>
                </tr>
              </thead>
              <tbody>
                {selectedClient.items.map((item) => (
                  <tr key={item.name}>
                    <td>{item.name}</td>
                    <td>{item.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
      )}

      {lessonComplete && !completionNoticeDismissed && (
        <div className="modal-backdrop completion-backdrop">
          <section
            aria-labelledby="completion-title"
            aria-modal="true"
            className="completion-window"
            role="dialog"
          >
            <h2 id="completion-title">Lição completada!</h2>
            <button
              autoFocus
              className="close-button"
              onClick={() => setCompletionNoticeDismissed(true)}
              type="button"
            >
              Continuar
            </button>
          </section>
        </div>
      )}
    </main>
  );
}

export default App;
