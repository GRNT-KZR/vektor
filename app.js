const loadBtn = document.getElementById("loadBtn");
const generalInfo = document.getElementById("generalInfo");
const productsTable = document.getElementById("productsTable");
const kpiValues = document.querySelectorAll(".kpi .value");

function getStatus(stock) {
  if (stock === 0) {
    return { text: "Rupture", className: "status-alert" };
  }
  if (stock <= 10) {
    return { text: "Critique", className: "status-low" };
  }
  return { text: "Disponible", className: "status-ok" };
}

async function loadData() {
  try {
    const response = await fetch("data.json");

    if (!response.ok) {
      throw new Error("Impossible de charger le fichier JSON.");
    }

    const data = await response.json();

    generalInfo.innerHTML = `
      <p><strong>Application :</strong> ${data.application}</p>
      <p><strong>Société :</strong> ${data.societe}</p>
      <p><strong>Environnement :</strong> ${data.environnement}</p>
      <p><strong>Dernière mise à jour :</strong> ${data.date_mise_a_jour}</p>
    `;

    kpiValues[0].textContent = data.kpis.clients;
    kpiValues[1].textContent = data.kpis.commandes;
    kpiValues[2].textContent = data.kpis.stock_faible;

    productsTable.innerHTML = "";

    data.produits.forEach((produit) => {
      const status = getStatus(produit.stock);

      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${produit.reference}</td>
        <td>${produit.nom}</td>
        <td>${produit.stock}</td>
        <td class="${status.className}">${status.text}</td>
      `;

      productsTable.appendChild(row);
    });
  } catch (error) {
    generalInfo.innerHTML = `<p style="color:#b91c1c;"><strong>Erreur :</strong> ${error.message}</p>`;
    productsTable.innerHTML = `<tr><td colspan="4">Erreur de chargement.</td></tr>`;
  }
}

loadBtn.addEventListener("click", loadData);