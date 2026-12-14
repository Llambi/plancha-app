---
asignatura: "te"
id: "te-caso2"
titulo: "Localización de vigilantes y flota de vehículos"
kind: "practico"
enunciado: "Una empresa de seguridad dispone de una flota de 15 vehículos para el personal que realiza las rondas de vigilancia. Como responsable del Departamento de Sistemas, el área de Operaciones le ha solicitado poder tener control en tiempo real de la ubicación de cada uno de los empleados de vigilancia y de sus vehículos, con el fin de poder enviar siempre el más cercano al punto de incidencia reportada. Para ello, su equipo de sistemas de información va a desarrollar una App para su uso por parte de los vigilantes de seguridad y, para ello, nos solicita:<ul><li>Los servicios de localización necesarios para ubicar tanto la flota de vehículos como los vigilantes de seguridad.</li><li>Los dispositivos utilizados.</li><li>El tipo de aplicación y la justificación de la elección.</li><li>Las funcionalidades requeridas</li></ul>"
fuente: "Modelo de examen. Caso práctico (Dr. Pablo Antonio Gargallo Jaquotot)"
orden: 2
---

<p><b>▪ Los servicios de localización necesarios para ubicar tanto la flota de vehículos como los vigilantes de seguridad.</b></p>
<p>Los servicios de localización necesarios para la ubicación serán los siguientes:</p>
<ul><li>LBS orientados a personas, con el fin de determinar la ubicación de los vigilantes.</li><li>LBS orientados a dispositivos, con el fin de determinar la ubicación de los vehículos.</li><li>Localización por proximidad.</li></ul>
<p><b>▪ Los dispositivos utilizados.</b></p>
<p>Los dispositivos requeridos serán:</p>
<ul><li>Teléfonos inteligentes con capacidad de geolocalización GNSS.</li><li>Tabletas digitales (tablets).</li><li>Dispositivos de rastreo con A-GPS.</li><li>Balizas (beacons).</li></ul>
<p><b>▪ El tipo de aplicación y la justificación de la elección.</b></p>
<p>La aplicación será de tipo nativa puesto que es la que mejor rendimiento tiene en relación a los sensores. Además, dado que los dispositivos móviles de los vigilantes serán propiedad de la compañía, se les instalará en un mismo sistema operativo, lo que facilitará el desarrollo.</p>
<p><b>▪ Las funcionalidades requeridas</b></p>
<p>Las funcionalidades que se requerirán serán las siguientes:</p>
<ul><li>Localización en tiempo real de los empleados en exteriores, para lo que se usará sus smartphones, los cuales deberán tener la localización activada en todo momento.</li><li>Localización en tiempo real de los empleados en la base, para lo que se usará sus smartphones y las balizas bluetooth con el fin de tenerlos disponibles en caso de emergencia.</li><li>Localización de los vehículos en tiempo real, para lo que se hará uso de los dispositivos de rastreo con A-GPS.</li><li>Envío de mensajes desde/al dispositivo/agente que se encuentra más cercano al lugar de los hechos.</li><li>Envío de mensajes al vehículo por si el vigilante está conduciendo.</li></ul>
