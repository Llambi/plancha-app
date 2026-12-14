---
asignatura: "iaic"
id: "iaic-ej11"
titulo: "Graphplan Cena de Cumpleaños"
kind: "practico"
enunciado: "<p>Se define un problema para organizar cenas de cumpleaños.</p><p>Nota: la acción carry se refiere a arrastrar la basura mientras que dolly se refiere a triturarla</p><p>Fichero de dominio:</p><pre>(define (domain birthday-dinner)\n (:requirements :strips)\n (:action cook\n   :parameters (?x)\n   :precondition (and (clean ?x))\n   :effect (and (dinner ?x)))\n (:action wrap\n   :parameters (?x)\n   :precondition (and (quiet ?x))\n   :effect (and (present ?x)))\n (:action carry\n   :parameters (?x)\n   :precondition (and (garbage ?x))\n   :effect (not (garbage ?x) not (clean ?x)))\n (:action dolly\n   :parameters (?x)\n   :precondition (and (garbage ?x))\n   :effect (not (garbage ?x) not (quiet ?x)))\n)</pre><p>Fichero de problema:</p><pre>(define (problem birthday-dinner)\n  (:domain birthday-dinner)\n  (:init (and (garbage x) (clean x) (quiet x)))\n  (:goal (and (dinner x) (present x) not\n(garbage x)))\n)</pre>"
figura: "figuras/iaic/repaso-s26.webp"
figurasRespuesta: ["figuras/iaic/repaso-s27.webp", "figuras/iaic/repaso-s28.webp", "figuras/iaic/repaso-s29.webp", "figuras/iaic/repaso-s30.webp", "figuras/iaic/repaso-s31.webp", "figuras/iaic/repaso-s32.webp", "figuras/iaic/repaso-s33.webp", "figuras/iaic/repaso-s34.webp"]
fuente: "Ejercicios de repaso 2026 (Elena Verdú Pérez)"
orden: 111
---

