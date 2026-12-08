export const party={name:'Emanuely',age:'15 Anos',phrase:'Você é meu convidado especial para uma noite marcante em minha vida.',
date:'30 de Janeiro',time:'às 19h',venue:'Espaço Rio Festas',address:'Avenida Monsenhor Félix, nº 246 – Irajá',
addressFull:'Avenida Monsenhor Félix, nº 246 – Irajá, Rio de Janeiro, RJ, Brasil',
mapsUrl:'https://maps.app.goo.gl/8HY53ptWB3eFDR2R7',
pixDisplay:'21 97572-7442',pixKey:'21975727442',pixName:'Emanuely da Silva Geraldo',bank:'Nubank',
qrImage:new URL('../assets/qrcode.jpeg',import.meta.url).href,music:'/audio/theme.mp3',
gifts:[['shirt','Calça/Bermuda','tamanho 38'],['book','Livros','(consultar)'],['paw','Pelúcias',''],['perfume','Perfumes/Hidratantes','fragrância doce'],['shoe','Calçados','tamanho 38'],['gem','Brincos de prata',''],['chain','Cordão de prata',''],['brush','Maquiagem','']] as [string,string,string][]};
export const wazeUrl=()=>`https://waze.com/ul?q=${encodeURIComponent(party.addressFull)}&navigate=yes`;
