import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.71.3:0',
  releaseNotes: {
    en_US: `Updated changedetection.io to 0.71.3.

**Fixes**

- The edit page of a watch that uses a plugin processor opens again, and its settings show as saved
- The Browser Steps and Visual Filter Selector tabs are full width again
- Settings now warns by name about a saved proxy or browser that is refused for using a private address

**Security**

- Other websites can no longer read the settings page, including the API key; only the API and RSS feeds accept cross-site requests
- Several fixes for script injection in RSS feeds and error messages
- A restored backup can no longer point the app at files outside the watch's folder
- Browser steps, JavaScript and recorded logins are hidden from MCP clients without the browser permission

[Full release notes](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.3)`,
    es_ES: `Actualizado changedetection.io a 0.71.3.

**Correcciones**

- La página de edición de un monitor que usa un procesador de plugin vuelve a abrirse y su configuración se muestra como guardada
- Las pestañas Browser Steps y Visual Filter Selector vuelven a ocupar todo el ancho
- La configuración ahora avisa por su nombre de un proxy o navegador guardado que se rechaza por usar una dirección privada

**Seguridad**

- Otros sitios web ya no pueden leer la página de configuración, incluida la clave de API; solo la API y los feeds RSS aceptan solicitudes de otros sitios
- Varias correcciones de inyección de scripts en los feeds RSS y en los mensajes de error
- Una copia de seguridad restaurada ya no puede dirigir la aplicación a archivos fuera de la carpeta del monitor
- Los pasos del navegador, el JavaScript y los inicios de sesión grabados se ocultan a los clientes MCP sin el permiso de navegador

[Notas completas de la versión](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.3)`,
    de_DE: `changedetection.io auf 0.71.3 aktualisiert.

**Fehlerbehebungen**

- Die Bearbeitungsseite einer Überwachung mit einem Plugin-Prozessor öffnet sich wieder, und ihre Einstellungen werden als gespeichert angezeigt
- Die Tabs Browser Steps und Visual Filter Selector nutzen wieder die volle Breite
- Die Einstellungen warnen jetzt namentlich vor einem gespeicherten Proxy oder Browser, der wegen einer privaten Adresse abgelehnt wird

**Sicherheit**

- Andere Websites können die Einstellungsseite samt API-Schlüssel nicht mehr lesen; nur die API und die RSS-Feeds nehmen Anfragen anderer Websites an
- Mehrere Korrekturen gegen Skript-Injektion in RSS-Feeds und Fehlermeldungen
- Eine wiederhergestellte Sicherung kann die App nicht mehr auf Dateien außerhalb des Ordners der Überwachung verweisen
- Browser-Schritte, JavaScript und aufgezeichnete Anmeldungen bleiben für MCP-Clients ohne Browser-Berechtigung verborgen

[Vollständige Versionshinweise](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.3)`,
    pl_PL: `Zaktualizowano changedetection.io do wersji 0.71.3.

**Poprawki**

- Strona edycji obserwacji korzystającej z procesora wtyczki znów się otwiera, a jej ustawienia są pokazywane jako zapisane
- Karty Browser Steps i Visual Filter Selector znów zajmują pełną szerokość
- Ustawienia ostrzegają teraz z nazwy o zapisanym proxy lub przeglądarce, które są odrzucane z powodu adresu prywatnego

**Bezpieczeństwo**

- Inne witryny nie mogą już odczytać strony ustawień, w tym klucza API; żądania z innych witryn przyjmują tylko API i kanały RSS
- Kilka poprawek wstrzykiwania skryptów w kanałach RSS i komunikatach o błędach
- Przywrócona kopia zapasowa nie może już kierować aplikacji do plików poza folderem obserwacji
- Kroki przeglądarki, JavaScript i nagrane logowania są ukryte przed klientami MCP bez uprawnienia do przeglądarki

[Pełne informacje o wydaniu](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.3)`,
    fr_FR: `Mise à jour de changedetection.io vers 0.71.3.

**Corrections**

- La page de modification d’une surveillance qui utilise un processeur de plugin s’ouvre de nouveau, et ses paramètres s’affichent comme enregistrés
- Les onglets Browser Steps et Visual Filter Selector occupent de nouveau toute la largeur
- Les paramètres signalent désormais par son nom un proxy ou un navigateur enregistré qui est refusé parce qu’il utilise une adresse privée

**Sécurité**

- Les autres sites web ne peuvent plus lire la page des paramètres, clé d’API comprise ; seuls l’API et les flux RSS acceptent les requêtes d’autres sites
- Plusieurs corrections d’injection de scripts dans les flux RSS et les messages d’erreur
- Une sauvegarde restaurée ne peut plus diriger l’application vers des fichiers hors du dossier de la surveillance
- Les étapes du navigateur, le JavaScript et les connexions enregistrées sont masqués aux clients MCP sans l’autorisation navigateur

[Notes de version complètes](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.3)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
