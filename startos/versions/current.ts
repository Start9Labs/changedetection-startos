import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.71.5:0',
  releaseNotes: {
    en_US: `Updated changedetection.io to 0.71.5.

**Features**

- Diff values in notifications can be cut to a length for services with a character limit, e.g. {{ diff(max_len=1500) }}
- The interface is available in Swedish

**Fixes**

- With a history limit, a page that returns to earlier text keeps its newest snapshot and sends its notification
- Snapshots that differ only in ignored text no longer show each other's text
- Restock monitoring tracks price changes to and from zero
- {{diff_changed_to}} and {{diff_changed_from}} contain only the value, without a neighboring space
- A notification error on a watch clears once a retry is delivered
- The watch list menu and Edit button fit on narrow screens

[Full release notes](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.5)`,
    es_ES: `Actualizado changedetection.io a 0.71.5.

**Novedades**

- Los valores de diferencias en las notificaciones se pueden recortar a una longitud para servicios con límite de caracteres, p. ej. {{ diff(max_len=1500) }}
- La interfaz está disponible en sueco

**Correcciones**

- Con un límite de historial, una página que vuelve a un texto anterior conserva su instantánea más reciente y envía su notificación
- Las instantáneas que solo difieren en texto ignorado ya no muestran el texto de la otra
- El seguimiento de existencias detecta cambios de precio hacia y desde cero
- {{diff_changed_to}} y {{diff_changed_from}} contienen solo el valor, sin un espacio contiguo
- El error de notificación de un monitor desaparece cuando se entrega un reintento
- El menú y el botón de edición de la lista de monitores caben en pantallas estrechas

[Notas completas de la versión](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.5)`,
    de_DE: `changedetection.io auf 0.71.5 aktualisiert.

**Neuerungen**

- Differenzwerte in Benachrichtigungen lassen sich für Dienste mit Zeichenbegrenzung auf eine Länge kürzen, z. B. {{ diff(max_len=1500) }}
- Die Oberfläche ist auf Schwedisch verfügbar

**Fehlerbehebungen**

- Bei begrenztem Verlauf behält eine Seite, die zu früherem Text zurückkehrt, ihren neuesten Schnappschuss und sendet ihre Benachrichtigung
- Schnappschüsse, die sich nur in ignoriertem Text unterscheiden, zeigen nicht mehr den Text des jeweils anderen
- Die Bestandsüberwachung erkennt Preisänderungen auf null und von null
- {{diff_changed_to}} und {{diff_changed_from}} enthalten nur den Wert, ohne angrenzendes Leerzeichen
- Der Benachrichtigungsfehler einer Überwachung verschwindet, sobald ein erneuter Versuch zugestellt wurde
- Menü und Bearbeiten-Schaltfläche der Überwachungsliste passen auf schmale Bildschirme

[Vollständige Versionshinweise](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.5)`,
    pl_PL: `Zaktualizowano changedetection.io do wersji 0.71.5.

**Nowości**

- Wartości różnic w powiadomieniach można skrócić do podanej długości dla usług z limitem znaków, np. {{ diff(max_len=1500) }}
- Interfejs jest dostępny w języku szwedzkim

**Poprawki**

- Przy limicie historii strona, która wraca do wcześniejszego tekstu, zachowuje najnowszą migawkę i wysyła powiadomienie
- Migawki różniące się tylko ignorowanym tekstem nie pokazują już nawzajem swojego tekstu
- Monitorowanie dostępności śledzi zmiany ceny do zera i od zera
- {{diff_changed_to}} i {{diff_changed_from}} zawierają tylko wartość, bez sąsiadującej spacji
- Błąd powiadomienia przy obserwacji znika po dostarczeniu ponowionej próby
- Menu i przycisk edycji na liście obserwacji mieszczą się na wąskich ekranach

[Pełne informacje o wydaniu](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.5)`,
    fr_FR: `Mise à jour de changedetection.io vers 0.71.5.

**Nouveautés**

- Les différences dans les notifications peuvent être coupées à une longueur pour les services limités en caractères, par ex. {{ diff(max_len=1500) }}
- L’interface est disponible en suédois

**Corrections**

- Avec une limite d’historique, une page qui revient à un texte antérieur conserve son instantané le plus récent et envoie sa notification
- Les instantanés qui ne diffèrent que par du texte ignoré n’affichent plus le texte l’un de l’autre
- Le suivi de stock détecte les changements de prix vers et depuis zéro
- {{diff_changed_to}} et {{diff_changed_from}} ne contiennent que la valeur, sans espace voisin
- L’erreur de notification d’une surveillance disparaît dès qu’une nouvelle tentative est livrée
- Le menu et le bouton de modification de la liste des surveillances tiennent sur les écrans étroits

[Notes de version complètes](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.5)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
