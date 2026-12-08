const WEBAPP_URL = "https://script.google.com/macros/s/AKfycbx7gQR0kDe4og_hTSI0nroUQ88uL6zNIYvV-0Fi9tVPgYd5tAWsDS9T-tZdRWZq1wlkOw/exec";

const EVENT = {
  id: "UFC335",
  titleLine1: "UFC",
  titleLine2: "335",
  matchupLabel: "Oliveira x Lopes",
  venue: "T-Mobile Arena, Las Vegas",
  dateLabel: "12 de dezembro",
  lockTimestamp: "2026-12-12T22:00:00Z", // sábado 12/12, 19h de Brasília (início dos early prelims)
  deadlineLabel: "sábado (12/12), 19:00 (horário de Brasília)",
  prizeAmount: "R$100",
  adminPinHash: "a4c42a3f5f7103ddb1042c34864a1bd8e7854308d80ab8b4bf41eb46ad62b3dc",
  // LISTA DE E-MAILS AUTORIZADOS: só quem digitar um desses e-mails na tela de entrada acessa o site.
  // Maiúscula/minúscula não importa. Lista vazia = acesso liberado para todos.
  allowedEmails: [
    "teste@email.com"
  ],
  fights: [
    { id:"f1", title:true, weight:"Peso-Leve (Cinturão BMF)", a:{name:"Charles Oliveira", rec:"37-11"}, b:{name:"Diego Lopes", rec:"28-8"} },
    { id:"f2", title:false, weight:"Peso-Pesado (Co-Main)", a:{name:"Sergei Pavlovich", rec:"21-3"}, b:{name:"Alex Pereira", rec:"13-4"} },
    { id:"f3", title:false, weight:"Peso-Mosca", a:{name:"Brandon Moreno", rec:"24-10-2"}, b:{name:"Charles Johnson", rec:"20-9"} },
    { id:"f4", title:false, weight:"Peso-Leve", a:{name:"King Green", rec:"36-18-1"}, b:{name:"Jared Gordon", rec:"21-10"} },
    { id:"f5", title:false, weight:"Meio-Pesado", a:{name:"Damian Pinas", rec:"11-1"}, b:{name:"Chris Ewert", rec:"9-2"} },
    { id:"f6", title:false, weight:"Peso-Galo", a:{name:"Kyler Phillips", rec:"12-5"}, b:{name:"Ethyn Ewing", rec:"10-2"} },
    { id:"f7", title:false, weight:"Peso-Leve", a:{name:"Chris Padilla", rec:"18-6-1"}, b:{name:"Chase Hooper", rec:"17-5-1"} },
    { id:"f8", title:false, weight:"Peso-Galo", a:{name:"Chris Gutierrez", rec:"22-6-2"}, b:{name:"Cody Haddon", rec:"9-1"} },
    { id:"f9", title:false, weight:"Meio-Pesado", a:{name:"Junior Tafa", rec:"7-6"}, b:{name:"Quentin Pasley", rec:"4-0"} },
    { id:"f10", title:false, weight:"Peso-Galo (F)", a:{name:"Jacqueline Cavalcanti", rec:"10-2"}, b:{name:"Michelle Montague", rec:"8-0"} },
    { id:"f11", title:false, weight:"Peso-Pena", a:{name:"John Yannis", rec:"10-5"}, b:{name:"Malcolm Wellmaker", rec:"10-3"} },
    { id:"f12", title:false, weight:"Peso-Palha (F)", a:{name:"Angela Hill", rec:"19-16"}, b:{name:"Shanelle Dyer", rec:"8-1"} },
    { id:"f13", title:false, weight:"Peso-Mosca", a:{name:"Nilson Rojas", rec:"9-1"}, b:{name:"Roque Conceição", rec:"12-3"} }
  ]
};