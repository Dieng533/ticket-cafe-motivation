export function generateTicketNumber(){
  let count = localStorage.getItem("ticketCount");
  count = count ? parseInt(count)+1 : 1;
  localStorage.setItem("ticketCount", count);
  return "GOUP-" + count.toString().padStart(4,"0");
}

export function saveTicket(data){
  const tickets = JSON.parse(localStorage.getItem("tickets")) || [];

  const ticket = {
    id: Date.now().toString(),
    numero_ticket: generateTicketNumber(),
    ...data,
    statut:"NON VALIDÉ",
    date:new Date().toLocaleString("fr-FR")
  };

  tickets.push(ticket);
  localStorage.setItem("tickets",JSON.stringify(tickets));
  localStorage.setItem("lastTicket",JSON.stringify(ticket));
  return ticket;
}
