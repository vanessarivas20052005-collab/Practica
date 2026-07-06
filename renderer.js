const conexion = require('../database');

const codigo=document.getElementById("codigo");
const nombre=document.getElementById("nombre");
const descripcion=document.getElementById("descripcion");
const cantidad=document.getElementById("cantidad");
const precio=document.getElementById("precio");
const estado=document.getElementById("estado");

const tabla=document.getElementById("tabla");

mostrar();

document.getElementById("guardar").addEventListener("click",()=>{

    if(nombre.value=="" || descripcion.value==""){
        alert("Complete los campos");
        return;
    }

    conexion.query(
        "INSERT INTO Productos(Nom_Prod,Desc_Producto,Can_Producto,Pre_Producto,Est_Producto) VALUES(?,?,?,?,?)",
        [
            nombre.value,
            descripcion.value,
            cantidad.value,
            precio.value,
            estado.value
        ],
        ()=>{
            limpiar();
            mostrar();
        }
    );

});

function mostrar(){

conexion.query("SELECT * FROM Productos",(err,datos)=>{

tabla.innerHTML="";

datos.forEach(producto=>{

tabla.innerHTML+=`

<tr>

<td>${producto.Cod_Producto}</td>

<td>${producto.Nom_Prod}</td>

<td>${producto.Desc_Producto}</td>

<td>${producto.Can_Producto}</td>

<td>${producto.Pre_Producto}</td>

<td>${producto.Est_Producto}</td>

<td>

<button class="btn btn-warning"
onclick="editar(${producto.Cod_Producto},
'${producto.Nom_Prod}',
'${producto.Desc_Producto}',
${producto.Can_Producto},
${producto.Pre_Producto},
'${producto.Est_Producto}')">

Editar

</button>

</td>

<td>

<button class="btn btn-danger"

onclick="eliminar(${producto.Cod_Producto})">

Eliminar

</button>

</td>

</tr>

`;

});

});

}

window.editar=(id,n,d,c,p,e)=>{

codigo.value=id;
nombre.value=n;
descripcion.value=d;
cantidad.value=c;
precio.value=p;
estado.value=e;

}

document.getElementById("actualizar").addEventListener("click",()=>{

conexion.query(

"UPDATE Productos SET Nom_Prod=?,Desc_Producto=?,Can_Producto=?,Pre_Producto=?,Est_Producto=? WHERE Cod_Producto=?",

[
nombre.value,
descripcion.value,
cantidad.value,
precio.value,
estado.value,
codigo.value
],

()=>{

limpiar();

mostrar();

}

);

});

window.eliminar=(id)=>{

conexion.query(

"DELETE FROM Productos WHERE Cod_Producto=?",

[id],

()=>{

mostrar();

}

);

}

function limpiar(){

codigo.value="";
nombre.value="";
descripcion.value="";
cantidad.value="";
precio.value="";
estado.value="";

}