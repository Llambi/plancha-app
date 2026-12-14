---
asignatura: "te"
id: "te-caso1"
titulo: "Monitorización IoT del personal sanitario"
kind: "practico"
enunciado: "En el Hospital General Universitario de la Marina, se ha detectado que el personal de enfermería y auxiliares de planta sufre altos niveles de fatiga física y mental, especialmente durante turnos nocturnos y en unidades de cuidados intensivos. La dirección ha decidido implementar una solución basada en tecnología IoT para monitorizar la actividad física y el estado de los profesionales sanitarios durante sus jornadas, con el objetivo de prevenir el agotamiento, redistribuir tareas de forma más eficiente y reducir errores humanos. Como especialista en tecnología y salud digital, has sido contratado/a para diseñar dicha solución y, para ello, nos solicita:<ul><li>Los dispositivos necesarios para la monitorización.</li><li>Las tecnologías usadas en cada uno de los dispositivos (Bluetooth, WiFi, GNSS…). Las funcionalidades ofrecidas por cada uno de los dispositivos.</li><li>La descripción del funcionamiento de la solución general. En este punto se deberá explicar el funcionamiento de los dispositivos dentro del conjunto, indicaciones para los empleados relativos a su uso y los datos que se obtienen.</li><li>Las limitaciones y/o posibles problemas de la solución propuesta.</li></ul>"
fuente: "Modelo de examen. Caso práctico (Dr. Pablo Antonio Gargallo Jaquotot)"
orden: 1
---

<p><b>▪ Los dispositivos necesarios para la monitorización</b></p>
<p>Los dispositivos necesarios para la monitorización:</p>
<ul><li>Pulsera para medir el ritmo cardíaco y el nivel de estrés.</li><li>Plantillas con sensores para detectar los pasos, velocidad y tiempo de pie.</li><li>Beacons ubicados en pasillos y determinadas salas clave (quirófanos, por ejemplo).</li><li>Sensor de localización en uniforme.</li></ul>
<p><b>▪ Las tecnologías usadas en cada uno de los dispositivos (Bluetooth, WiFi, GNSS…). Las funcionalidades ofrecidas por cada uno de los dispositivos.</b></p>
<p>Las tecnologías requeridas:</p>
<ul><li>BLE + WiFi para las pulseras.</li><li>BLE para las plantillas.</li><li>BLE para los beacons.</li><li>BLE + WiFi + A-GPS + NFC para el sensor de localización.</li></ul>
<p><b>▪ La descripción del funcionamiento de la solución general. En este punto se deberá explicar el funcionamiento de los dispositivos dentro del conjunto, indicaciones para los empleados relativos a su uso y los datos que se obtienen.</b></p>
<p>Cada miembro del personal comenzará el día poniéndose todos los dispositivos antes de comenzar la jornada. Una vez puestos, comenzará la monitorización de los datos, especialmente los relativos al estrés y a las pulsaciones (frecuencia cardiaca). La persona que supervise el procedimiento, tendrá, en tiempo real, los datos de todo el personal, especialmente de aquellos que se encuentren en lugares críticos como quirófanos o UCI. En caso de detectarse indicios de fatiga, la solución disparará una alarma que será detectada por la persona supervisora y ello hará que se tomen las medidas pertinentes. Asimismo, la solución permite observar el personal que hay en cada planta/sala y, en caso de haber saturación en alguna de ellas, lanzar un aviso para que la persona supervisora pueda redistribuir parte del personal a otras zonas.</p>
<p>Al final de la jornada, el personal dejará cargando los dispositivos que lo requieran.</p>
<p><b>▪ Las limitaciones y/o posibles problemas de la solución propuesta.</b></p>
<p>Las limitaciones y/o posibles problemas:</p>
<ul><li>Los datos recogidos deberán estar almacenados de manera anónima para cumplir con la protección de datos.</li><li>Puede ser considerado, por el personal, como un sistema de control, lo que puede llevar a una cierta resistencia para su implantación.</li><li>Dependiendo de los requisitos solicitados, la solución puede conllevar un coste elevado, y más teniendo en cuenta que los datos deberán ser anonimizados y tener un trato especial.</li><li>Puede haber problemas con la batería de algunos dispositivos, especialmente cuando lleven una gran cantidad de ciclos de carga.</li></ul>
