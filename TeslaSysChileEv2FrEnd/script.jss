    let solicitudes = [];

    function mostrarsolicitudes() {
        var tabla = document.getElementById("tablasolicitudes");

        solicitudes.forEach(function (solicitud) {
            var fila = tabla.insertRow();
            fila.innerHTML = `
                <td>${solicitud.nombre}</td>
                <td>${solicitud.correo}</td>
                <td>${solicitud.area}</td>
                <td>${solicitud.tipo}</td>
                <td>${solicitud.descripcion}</td>`;
            });
    }

    document
    .getElementById("formulario")
    .addEventListener("submit", function (event) {
      event.preventDefault();

      var nombre = document.getElementById("nombre").value;
      var correo = document.getElementById("correo").value;
      var areatrabajo = document.getElementById("areatrabajo").value;
      var tiposolicitud = document.getElementById("tiposolicitud").value;
      var descripcionproblema = document.getElementById("descripcionproblema").value;

      if (nombre.trim() === ""){
        alert("Faltan datos.");
        return;
      }
      if (correo.trim() === ""){
        alert("Faltan datos.");
        return;
      }
      if (areatrabajo.trim() === ""){
        alert("Faltan datos.");
        return;
      }
      if (tiposolicitud.trim() === ""){
        alert("Faltan datos.");
        return;
      }
      if (descripcionproblema.trim() === ""){
        alert("Faltan datos.");
        return;
      }
       else {
        let nuevasolicitud = {
          nombre: nombre,
          correo: correo,
          area: areatrabajo,
          tipo: tiposolicitud,
          descripcion: descripcionproblema
        };

        solicitudes.push(nuevasolicitud);
        mostrarsolicitudes();

        alert("Su solicitud fue registrada correctamente.");
        document.getElementById("formulario").reset();
        console.log(solicitudes);
      }
    });

    mostrarsolicitudes();
