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
];

const lessonActions = {
  retirada: [
    "Abra Vendas e escolha Coleta de Vendas.",
    "Escolha Retirada do Cliente.",
    "Clique em pelo menos cinco vendas diferentes e pressione F5 para consultar cada pedido.",
  ],
  varejo: [
    "Abra Vendas > Coleta de Vendas e escolha varejo.",
    "Selecione uma venda e libere para o vendedor.",
    "Pressione Consultar e confirme a listagem destacada em laranja.",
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

const makeClient = (
  id,
  name,
  clientCode,
  sellerCode,
  city,
  purchaseDate,
  products,
) => ({
  id,
  name,
  clientCode,
  sellerCode,
  city,
  purchaseDate,
  items: products.map(([productName, quantity]) => ({
    name: productName,
    quantity,
  })),
});

const clientsByCollectionType = {
  "Retirada do Cliente": initialClients,
  "retirada pelo cliente": [
    makeClient(
      "rpc-501",
      "Auto Peças Avenida",
      "501",
      "V-019",
      "Jundiaí",
      "03/12/2026",
      [
        ["Para-choque dianteiro Fiat Uno Way", 1],
        ["Grade radiador Fiat Uno preta", 1],
      ],
    ),
    makeClient(
      "rpc-502",
      "Peças do Parque Ltda.",
      "502",
      "V-011",
      "Limeira",
      "04/12/2026",
      [
        ["Retrovisor VW Saveiro 2018", 2],
        ["Lanterna dianteira Renault Logan", 1],
      ],
    ),
  ],
  varejo: [
    makeClient(
      "var-601",
      "Auto Center Central",
      "601",
      "V-005",
      "Americana",
      "01/12/2026",
      [
        ["Palheta limpador universal 22 polegadas", 2],
        ["Lâmpada H7 automotiva", 4],
      ],
    ),
    makeClient(
      "var-602",
      "Oficina Avenida Brasil",
      "602",
      "V-028",
      "Piracicaba",
      "05/12/2026",
      [
        ["Filtro de ar Chevrolet Onix", 1],
        ["Pastilha de freio dianteira", 1],
      ],
    ),
  ],
  "serviço express": [
    makeClient(
      "sex-701",
      "Rápido Car Serviços",
      "701",
      "V-017",
      "Valinhos",
      "02/12/2026",
      [
        ["Bateria automotiva 60 Ah", 1],
        ["Cabo de bateria positivo", 1],
      ],
    ),
    makeClient(
      "sex-702",
      "Mecânica do Lago",
      "702",
      "V-023",
      "Indaiatuba",
      "06/12/2026",
      [
        ["Correia dentada Fiat Palio", 1],
        ["Tensor da correia dentada", 1],
      ],
    ),
  ],
  "serviço movel": [
    makeClient(
      "smv-801",
      "Socorro Auto Pista",
      "801",
      "V-004",
      "Atibaia",
      "30/11/2026",
      [
        ["Macaco hidráulico automotivo", 1],
        ["Chave de roda cruzeta", 1],
      ],
    ),
    makeClient(
      "smv-802",
      "Auto Socorro Vale",
      "802",
      "V-031",
      "Bragança Paulista",
      "05/12/2026",
      [
        ["Kit reparo para pneu sem câmara", 1],
        ["Compressor portátil 12 V", 1],
      ],
    ),
  ],
  transportadora: [
    makeClient(
      "trp-901",
      "Distribuidora Via Norte",
      "901",
      "V-012",
      "Araraquara",
      "28/11/2026",
      [
        ["Farol auxiliar Chevrolet S10", 2],
        ["Parabarro dianteiro direito", 1],
      ],
    ),
    makeClient(
      "trp-902",
      "Peças Rodoviárias Paulista",
      "902",
      "V-026",
      "Bauru",
      "04/12/2026",
      [
        ["Retrovisor externo Iveco Daily", 1],
        ["Lanterna traseira de caminhão", 2],
      ],
    ),
  ],
  "rota fixa": [
    makeClient(
      "rtf-101",
      "Auto Peças Estação",
      "101",
      "V-009",
      "Mogi Mirim",
      "27/11/2026",
      [
        ["Amortecedor traseiro Honda Fit", 2],
        ["Coxim superior do amortecedor", 2],
      ],
    ),
    makeClient(
      "rtf-102",
      "Comercial das Peças",
      "102",
      "V-015",
      "Itu",
      "03/12/2026",
      [
        ["Bomba d'água Ford Ka", 1],
        ["Válvula termostática Ford Ka", 1],
      ],
    ),
  ],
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
        event.stopPropagation();

        if (collectionOpened && collectionType === "Retirada do Cliente") {
          if (f5ClientId) {
            setSelectedClientId(f5ClientId);
            setProductsOpen(true);
            setViewedClientIds((currentIds) =>
              currentIds.includes(f5ClientId)
                ? currentIds
                : [...currentIds, f5ClientId],
            );
          }
        }
        return;
      }

      if (event.key === "Escape") {
        setProductsOpen(false);
      }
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
    setClickedClientIds((currentIds) =>
      currentIds.includes(clientId) ? currentIds : [...currentIds, clientId],
    );
  }

  function toggleClientCheckbox(clientId) {
    selectClient(clientId);
    setCheckedClientIds((currentIds) =>
      currentIds.includes(clientId)
        ? currentIds.filter((currentId) => currentId !== clientId)
        : [...currentIds, clientId],
    );
  }

  function releaseSelectedClient() {
    if (!selectedClient) return;
    setJustReleasedClientId(selectedClient.id);
    setOrangeSelectedClientId(null);
  }

  function consultSelectedClient() {
    if (!selectedClient) return;

    const releasedListing = visibleClients.find(
      (client) => client.id === justReleasedClientId,
    );

    if (collectionType === "varejo" && releasedListing) {
      setSelectedClientId(releasedListing.id);
      setF5ClientId(releasedListing.id);
      setOrangeSelectedClientId(releasedListing.id);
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
            aria-label="Abrir próxima lição: Varejo"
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
        <nav className="wms-navigation" aria-label="Navegação do WMS">
          <div className="sales-navigation">
            <button
              aria-expanded={salesMenuOpen}
              aria-haspopup="true"
              className="navigation-button"
              onClick={() => setSalesMenuOpen((isOpen) => !isOpen)}
              type="button"
            >
              Vendas
            </button>
            {salesMenuOpen && (
              <div className="sales-menu" role="menu">
                <button onClick={openCollection} role="menuitem" type="button">
                  Coleta de Vendas
                </button>
              </div>
            )}
          </div>
        </nav>

        <div className="workspace-content">
          {collectionOpened ? (
            <section aria-label="Coleta de Vendas">
              <header className="collection-header">
                <select
                  aria-label="Tipo de coleta"
                  className="collection-type-select"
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
                <div className="collection-actions">
                  <button
                    className="wms-action-button"
                    onClick={consultSelectedClient}
                    type="button"
                  >
                    Consultar
                    <svg
                      aria-hidden="true"
                      className="action-icon eye-icon"
                      viewBox="0 0 24 24"
                    >
                      <path d="M2.5 12s3.3-6 9.5-6 9.5 6 9.5 6-3.3 6-9.5 6-9.5-6-9.5-6Z" />
                      <circle cx="12" cy="12" r="2.5" />
                    </svg>
                  </button>
                  <button
                    className="wms-action-button collect-button"
                    disabled
                    type="button"
                  >
                    Coletar Venda
                    <svg
                      aria-hidden="true"
                      className="action-icon person-icon"
                      viewBox="0 0 24 24"
                    >
                      <circle cx="12" cy="6.5" r="3.5" />
                      <path d="M4.5 21v-2a7.5 7.5 0 0 1 15 0v2Z" />
                    </svg>
                  </button>
                  <button
                    className="wms-action-button release-button"
                    disabled={!isVarejoLesson || !selectedClient}
                    onClick={releaseSelectedClient}
                    type="button"
                  >
                    Liberar p/ vendedor
                  </button>
                </div>
              </header>

              {collectionType && (
                <div className="table-scroll">
                  <table className="clients-table">
                    <thead>
                      <tr>
                        <th scope="col">
                          <span className="visually-hidden">Selecionar</span>
                        </th>
                        <th scope="col">Nome do cliente</th>
                        <th scope="col">Código do cliente</th>
                        <th scope="col">Código do vendedor</th>
                        <th scope="col">Cidade</th>
                        <th scope="col">Data da compra</th>
                      </tr>
                    </thead>
                    <tbody>
                      {visibleClients.map((client) => {
                        const isSelected = selectedClientId === client.id;
                        const isRecentlyReleased =
                          orangeSelectedClientId === client.id;
                        const columns = [
                          ["name", client.name],
                          ["clientCode", client.clientCode],
                          ["sellerCode", client.sellerCode],
                          ["city", client.city],
                          ["purchaseDate", client.purchaseDate],
                        ];

                        return (
                          <tr
                            className={[
                              isSelected && "client-selected",
                              isRecentlyReleased && "client-released-highlight",
                            ]
                              .filter(Boolean)
                              .join(" ")}
                            key={client.id}
                            onClick={() => selectClient(client.id)}
                            aria-selected={isSelected}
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
                            {columns.map(([field, value]) => {
                              return (
                                <td
                                  key={field}
                                  onDoubleClick={(event) => {
                                    event.preventDefault();
                                    event.stopPropagation();
                                    selectClient(client.id);
                                    setF5ClientId(client.id);
                                    const selection = window.getSelection();
                                    const range = document.createRange();
                                    range.selectNodeContents(
                                      event.currentTarget,
                                    );
                                    selection?.removeAllRanges();
                                    selection?.addRange(range);
                                  }}
                                >
                                  {value}
                                </td>
                              );
                            })}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ) : null}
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
              <div>
                <h2 id="products-title">Itens da venda</h2>
              </div>
              <button
                aria-label="Fechar itens da venda"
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
                  <th scope="col">Produto</th>
                  <th scope="col">Quantidade</th>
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
            <svg
              aria-hidden="true"
              className="completion-mark"
              viewBox="0 0 32 32"
            >
              <circle cx="16" cy="16" r="13" />
              <path d="m9 16 4.5 4.5L23 11" />
            </svg>
            <h2 id="completion-title">Lição completada!</h2>
            <button
              autoFocus
              className="close-button"
              onClick={() => {
                setCompletionNoticeDismissed(true);
                setProductsOpen(false);
              }}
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
