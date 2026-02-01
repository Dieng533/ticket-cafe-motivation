import logo from "../assets/logo.png";

export default function Success() {
  const ticket = JSON.parse(localStorage.getItem("lastTicket"));

  if (!ticket) {
    return <p>Aucun ticket trouvé</p>;
  }

  return (
    <div className="container text-center mt-5">
      <img src={logo} alt="GO'UP" style={{ width: "120px" }} />
      <h2 className="mt-3">🎟 Ticket Café Motivation</h2>
      <p><strong>Nom :</strong> {ticket.nom}</p>
      <p><strong>Type :</strong> {ticket.type}</p>
      <p><strong>Prix :</strong> {ticket.prix} FCFA</p>
      <p><strong>Numéro :</strong> {ticket.numero}</p>
    </div>
  );
}
