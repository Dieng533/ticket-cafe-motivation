import { useState, useEffect } from "react";

export default function Admin() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    setTickets(JSON.parse(localStorage.getItem("tickets")) || []);
  }, []);

  const validateTicket = (id) => {
    const updated = tickets.map((t) =>
      t.id === id ? { ...t, statut: "VALIDÉ" } : t
    );
    setTickets(updated);
    localStorage.setItem("tickets", JSON.stringify(updated));
  };

  return (
    <div className="container py-5">
      <h3 className="fw-bold mb-4">🎟️ Validation des tickets</h3>

      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>Numéro</th>
            <th>Nom</th>
            <th>Ticket</th>
            <th>Statut</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((t) => (
            <tr key={t.id}>
              <td>{t.numero_ticket}</td>
              <td>{t.nom}</td>
              <td>{t.type_ticket}</td>
              <td>
                <span
                  className={`badge ${
                    t.statut === "VALIDÉ" ? "bg-success" : "bg-warning"
                  }`}
                >
                  {t.statut}
                </span>
              </td>
              <td>
                {t.statut !== "VALIDÉ" && (
                  <button
                    className="btn btn-sm btn-success"
                    onClick={() => validateTicket(t.id)}
                  >
                    Valider
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
