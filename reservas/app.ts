// Demo original, independiente de Cabañas Sidharta. Datos solamente ficticios.
type Status = "Pendiente" | "Confirmada" | "Cancelada";
type Booking = {id:string; guest:string; cabin:string; start:string; end:string; status:Status};
type Draft = Omit<Booking,"id">;
const cabins = ["Bosque","Lago","Montaña"];
export function validate(d:Draft, records:Booking[], id?:string):string {
  if(!d.guest.trim() || d.guest.trim().length>70) return "Ingresá un nombre ficticio (máximo 70 caracteres).";
  if(!cabins.includes(d.cabin)) return "Seleccioná una cabaña válida.";
  if(!["Pendiente","Confirmada","Cancelada"].includes(d.status)) return "Estado inválido.";
  const validDate=(s:string)=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&!Number.isNaN(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
  if(!validDate(d.start)||!validDate(d.end)||d.end<=d.start) return "La salida debe ser posterior a la entrada.";
  if(d.status!=="Cancelada"&&records.some(r=>r.id!==id&&r.cabin===d.cabin&&r.status!=="Cancelada"&&d.start<r.end&&d.end>r.start)) return "La cabaña ya tiene una reserva en esas fechas.";
  return "";
}
const empty:Draft={guest:"",cabin:"Bosque",start:"",end:"",status:"Pendiente"};
const DB="pablo-reservas-demo-v1";
function connect():Promise<IDBDatabase>{return new Promise((resolve,reject)=>{const req=indexedDB.open(DB,1);req.onupgradeneeded=()=>req.result.createObjectStore("bookings",{keyPath:"id"});req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
async function read():Promise<Booking[]>{const db=await connect();return new Promise((resolve,reject)=>{const t=db.transaction("bookings"),q=t.objectStore("bookings").getAll();q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error);t.oncomplete=()=>db.close();});}
async function write(action:"put"|"delete",value:Booking|string):Promise<void>{const db=await connect();return new Promise((resolve,reject)=>{const t=db.transaction("bookings","readwrite"),store=t.objectStore("bookings");if(action==="put")store.put(value);else store.delete(value as string);t.oncomplete=()=>{db.close();resolve()};t.onerror=t.onabort=()=>{db.close();reject(t.error)};});}
function display(s:string){return s.split("-").reverse().join("/")}
declare const React:any, ReactDOM:any;
const root=typeof document!=="undefined" ? document.getElementById("app"):null;
if(root && typeof React!=="undefined" && typeof ReactDOM!=="undefined"){
 const h=React.createElement;
 const date=(offset:number)=>{const d=new Date();d.setDate(d.getDate()+offset);return d.toISOString().slice(0,10)};
 function App(){
  const [rows,setRows]=React.useState([] as Booking[]),[draft,setDraft]=React.useState({...empty}),[edit,setEdit]=React.useState(""),[search,setSearch]=React.useState(""),[filter,setFilter]=React.useState("Todos"),[message,setMessage]=React.useState("Cargando reservas…"),[busy,setBusy]=React.useState(true),[weather,setWeather]=React.useState("Pronóstico disponible a pedido.");
  React.useEffect(()=>{read().then(r=>{setRows(r);setMessage("Reservas listas.");setBusy(false)}).catch(()=>{setMessage("No se pudo abrir la base local. Verificá que el navegador permita IndexedDB.")});},[]);
  const field=(key:keyof Draft,value:string)=>setDraft((d:Draft)=>({...d,[key]:value}));
  const reset=()=>{setDraft({...empty});setEdit("")};
  async function save(e:Event){e.preventDefault();const error=validate(draft,rows,edit||undefined);if(error){setMessage(error);return;}setBusy(true);try{const r={...draft,guest:draft.guest.trim(),id:edit||crypto.randomUUID()};await write("put",r);setRows(await read());setMessage(edit?"Reserva actualizada.":"Reserva creada.");reset()}catch{setMessage("No se pudo guardar la reserva.")}finally{setBusy(false)}}
  async function remove(r:Booking){if(!window.confirm("¿Eliminar la reserva ficticia de "+r.guest+"?"))return;setBusy(true);try{await write("delete",r.id);setRows(await read());if(edit===r.id)reset();setMessage("Reserva eliminada.")}catch{setMessage("No se pudo eliminar.")}finally{setBusy(false)}}
  async function sample(){setBusy(true);try{const d:Draft={guest:"Huésped demo",cabin:"Lago",start:date(2),end:date(5),status:"Confirmada"};const error=validate(d,rows);if(error){setMessage(error);return}await write("put",{...d,id:crypto.randomUUID()});setRows(await read());setMessage("Ejemplo agregado.")}catch{setMessage("No se pudo crear el ejemplo.")}finally{setBusy(false)}}
  async function forecast(){setWeather("Consultando Open-Meteo…");try{const req=await fetch("https://api.open-meteo.com/v1/forecast?latitude=-41.13&longitude=-71.31&current=temperature_2m&timezone=America%2FArgentina%2FBuenos_Aires",{signal:AbortSignal.timeout(9000)});if(!req.ok)throw Error();const data=await req.json();if(typeof data.current?.temperature_2m!=="number")throw Error();setWeather("Bariloche · "+data.current.temperature_2m+" °C (temperatura actual)")}catch{setWeather("Pronóstico no disponible. Podés reintentar.")}}
  const filtered=rows.filter((r:Booking)=>(filter==="Todos"||r.status===filter)&&(r.guest+" "+r.cabin).toLowerCase().includes(search.toLowerCase())).sort((a:Booking,b:Booking)=>a.start.localeCompare(b.start));
  const input=(label:string,key:keyof Draft,type="text")=>h("label",{key},label,h("input",{required:true,type,value:draft[key],onChange:(e:any)=>field(key,e.target.value),maxLength:key==="guest"?70:undefined,placeholder:key==="guest"?"Ej. Huésped demo":undefined}));
  const select=(label:string,key:keyof Draft,options:string[])=>h("label",{key},label,h("select",{value:draft[key],onChange:(e:any)=>field(key,e.target.value)},options.map(o=>h("option",{key:o},o))));
  return h(React.Fragment,null,
   h("section",{className:"stats","aria-label":"Resumen"},[["Reservas",rows.length],["Confirmadas",rows.filter((r:Booking)=>r.status==="Confirmada").length],["Pendientes",rows.filter((r:Booking)=>r.status==="Pendiente").length]].map(([label,n])=>h("div",{className:"stat",key:label},h("span",null,label),h("strong",null,n)))),
   h("div",{className:"layout"},
    h("section",{className:"panel"},h("h2",null,edit?"Editar reserva":"Nueva reserva"),h("form",{onSubmit:save},input("Nombre ficticio","guest"),select("Cabaña","cabin",cabins),h("div",{className:"dates"},input("Entrada","start","date"),input("Salida","end","date")),select("Estado","status",["Pendiente","Confirmada","Cancelada"]),h("div",{className:"actions"},h("button",{disabled:busy,type:"submit"},edit?"Guardar cambios":"Crear reserva"),edit?h("button",{type:"button",className:"secondary",onClick:reset},"Cancelar edición"):null)),h("p",{role:"status",className:"message"},message)),
    h("section",{className:"panel"},h("div",{className:"panel-head"},h("h2",null,"Reservas"),h("button",{className:"secondary",disabled:busy,onClick:sample},"Cargar ejemplo")),h("div",{className:"filters"},h("input",{type:"search",placeholder:"Buscar huésped o cabaña","aria-label":"Buscar reservas",value:search,onChange:(e:any)=>setSearch(e.target.value)}),h("select",{"aria-label":"Filtrar estado",value:filter,onChange:(e:any)=>setFilter(e.target.value)},["Todos","Pendiente","Confirmada","Cancelada"].map(o=>h("option",{key:o},o)))),
      filtered.length?h("div",{className:"table-wrap"},h("table",null,h("thead",null,h("tr",null,["Huésped / Cabaña","Fechas","Estado","Acciones"].map(x=>h("th",{key:x,scope:"col"},x)))),h("tbody",null,filtered.map((r:Booking)=>h("tr",{key:r.id},h("td",null,h("strong",null,r.guest),h("small",null,r.cabin)),h("td",null,display(r.start),h("small",null,display(r.end))),h("td",null,h("span",{className:"status "+r.status.toLowerCase()},r.status)),h("td",null,h("div",{className:"row-actions"},h("button",{disabled:busy,className:"secondary",onClick:()=>{setEdit(r.id);setDraft({...r});setMessage("Editando reserva.");}},"Editar"),h("button",{disabled:busy,className:"danger",onClick:()=>remove(r)},"Eliminar")))))))):h("p",{className:"empty"},"No hay reservas que coincidan. Creá una o cargá un ejemplo."))),
   h("section",{className:"panel weather"},h("div",null,h("h2",null,"Clima del destino ficticio"),h("p",{role:"status"},weather),h("small",null,"Datos: ",h("a",{href:"https://open-meteo.com/",target:"_blank",rel:"noopener noreferrer"},"Open-Meteo"))),h("button",{className:"secondary",onClick:forecast},"Consultar clima"))
  );
 }
 ReactDOM.createRoot(root).render(h(App));
} else if(root){root.textContent="No se pudo cargar React. Revisá la conexión y recargá la página."}
