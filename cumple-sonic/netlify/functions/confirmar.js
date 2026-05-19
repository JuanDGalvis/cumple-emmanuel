exports.handler = async function(event) {

const body =
JSON.parse(event.body || "{}");

const nombre =
body.nombre || "Invitado";

const mensaje =
encodeURIComponent(
`🎉 ${nombre} confirmó asistencia al cumpleaños de Emmanuel ⚡🦔`
);

/* NUMERO 1 */

await fetch(
`https://api.callmebot.com/whatsapp.php?phone=573127760552&text=${mensaje}&apikey=7934964`
);

/* NUMERO 2 */

await fetch(
`https://api.callmebot.com/whatsapp.php?phone=573053242721&text=${mensaje}&apikey=9926890`
);

return {
statusCode:200,
body:JSON.stringify({
ok:true
})
};

};