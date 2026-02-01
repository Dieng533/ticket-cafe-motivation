import { useState } from "react";
import logo from "../assets/logo.png";
import { saveTicket } from "../services/ticketService";

export default function Home() {
  const [nom, setNom] = useState("");
  const [tel, setTel] = useState("");
  const [type, setType] = useState("DOSE");
  const [quantite, setQuantite] = useState(1);

  const PRICES = {
    DOSE: 3000,
    VIP: 5000,
    VVIP: 10000,
  };

  const handlePay = () => {
    if (!nom || !tel) {
      alert("Veuillez remplir tous les champs");
      return;
    }

    const prix = PRICES[type];
    const total = prix * quantite;

    const ticket = saveTicket({
      nom,
      tel,
      type_ticket: type,
      prix,
      quantite,
      total,
    });

    // Notification admin WhatsApp
    const adminPhone = "221784953056";
    const msg = `
Nouvel achat 🎫 Café Motivation GO'UP

Nom : ${ticket.nom}
Téléphone : ${ticket.tel}
Ticket : ${ticket.type_ticket}
Quantité : ${ticket.quantite}
Total : ${ticket.total} FCFA
Numéro : ${ticket.numero_ticket}
    `;
    window.open(
      `https://wa.me/${adminPhone}?text=${encodeURIComponent(msg)}`,
      "_blank"
    );

    // Redirection Wave
    window.location.href =
      "https://pay.wave.com/m/M_sn_mw86fQUtQu1n/c/sn/";
  };

  return (
    <div className="container py-5">
      <div className="card shadow-lg rounded-4 p-4 mx-auto" style={{ maxWidth: 520 }}>
        <div className="text-center mb-4">
          <img src={logo} alt="GO'UP" height="80" />
          <h3 className="mt-3 fw-bold">Café Motivation GO'UP</h3>
        </div>

        <input
          className="form-control mb-3"
          placeholder="Nom complet"
          onChange={(e) => setNom(e.target.value)}
        />

        <input
          className="form-control mb-3"
          placeholder="Téléphone"
          onChange={(e) => setTel(e.target.value)}
        />

        <select className="form-select mb-3" onChange={(e) => setType(e.target.value)}>
          <option value="DOSE">Dose – 3 000 FCFA</option>
          <option value="VIP">VIP – 5 000 FCFA</option>
          <option value="VVIP">VVIP – 10 000 FCFA</option>
        </select>

        <input
          type="number"
          className="form-control mb-4"
          min="1"
          value={quantite}
          onChange={(e) => setQuantite(e.target.value)}
        />

        <button className="btn btn-warning btn-lg w-100 fw-bold" onClick={handlePay}>
          Payer avec Wave
        </button>
      </div>
    </div>
  );
}
