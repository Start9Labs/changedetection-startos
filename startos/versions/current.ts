import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.71.3:0',
  releaseNotes: {
    en_US: `Updated changedetection.io to 0.71.3.

**Fixes**

- The edit page of a watch that uses a plugin processor opens again, and its settings show as saved
- The Browser Steps and Visual Filter Selector tabs are wider again
- Settings now warns by name about a saved proxy or browser that is refused for using a private address

**Security**

- Browser scripts on other origins can no longer read Settings or its API key; only RSS feeds and the API (when it requires a key) still allow cross-origin reads
- Several fixes for script injection in RSS feeds and error messages
- A restored backup can no longer point the app at files outside the watch's folder
- Browser steps, JavaScript and recorded logins are hidden from MCP clients without the browser permission

[Full release notes](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.3)`,
    es_ES: `Actualizado changedetection.io a 0.71.3.

**Correcciones**

- La página de edición de un monitor que usa un procesador de plugin vuelve a abrirse y su configuración se muestra como guardada
- Las pestañas Browser Steps y Visual Filter Selector vuelven a ser más anchas
- La configuración ahora avisa por su nombre de un proxy o navegador guardado que se rechaza por usar una dirección privada

**Seguridad**

- Los scripts de otros orígenes ya no pueden leer la página de configuración ni su clave de API; en el navegador, solo los feeds RSS y la API (cuando exige una clave) permiten lecturas desde otros orígenes
- Varias correcciones de inyección de scripts en los feeds RSS y en los mensajes de error
- Una copia de seguridad restaurada ya no puede dirigir la aplicación a archivos fuera de la carpeta del monitor
- Los pasos del navegador, el JavaScript y los inicios de sesión grabados se ocultan a los clientes MCP sin el permiso de navegador

[Notas completas de la versión](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.3)`,
    de_DE: `changedetection.io auf 0.71.3 aktualisiert.

**Fehlerbehebungen**

- Die Bearbeitungsseite einer Überwachung mit einem Plugin-Prozessor öffnet sich wieder, und ihre Einstellungen werden als gespeichert angezeigt
- Die Tabs Browser Steps und Visual Filter Selector sind wieder breiter
- Die Einstellungen warnen jetzt namentlich vor einem gespeicherten Proxy oder Browser, der wegen einer privaten Adresse abgelehnt wird

**Sicherheit**

- Skripte mit anderem Ursprung können die Einstellungsseite samt API-Schlüssel nicht mehr lesen; nur RSS-Feeds und die API (wenn sie einen Schlüssel verlangt) erlauben solche Lesezugriffe im Browser weiterhin
- Mehrere Korrekturen gegen Skript-Injektion in RSS-Feeds und Fehlermeldungen
- Eine wiederhergestellte Sicherung kann die App nicht mehr auf Dateien außerhalb des Ordners der Überwachung verweisen
- Browser-Schritte, JavaScript und aufgezeichnete Anmeldungen bleiben für MCP-Clients ohne Browser-Berechtigung verborgen

[Vollständige Versionshinweise](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.3)`,
    pl_PL: `Zaktualizowano changedetection.io do wersji 0.71.3.

**Poprawki**

- Strona edycji obserwacji korzystającej z procesora wtyczki znów się otwiera, a jej ustawienia są pokazywane jako zapisane
- Karty Browser Steps i Visual Filter Selector znów są szersze
- Ustawienia ostrzegają teraz z nazwy o zapisanym proxy lub przeglądarce, które są odrzucane z powodu adresu prywatnego

**Bezpieczeństwo**

- Skrypty z innych źródeł nie mogą już odczytać strony ustawień ani klucza API; tylko kanały RSS i API (gdy wymaga klucza) nadal pozwalają na taki odczyt w przeglądarce
- Kilka poprawek wstrzykiwania skryptów w kanałach RSS i komunikatach o błędach
- Przywrócona kopia zapasowa nie może już kierować aplikacji do plików poza folderem obserwacji
- Kroki przeglądarki, JavaScript i nagrane logowania są ukryte przed klientami MCP bez uprawnienia do przeglądarki

[Pełne informacje o wydaniu](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.3)`,
    fr_FR: `Mise à jour de changedetection.io vers 0.71.3.

**Corrections**

- La page de modification d’une surveillance qui utilise un processeur de plugin s’ouvre de nouveau, et ses paramètres s’affichent comme enregistrés
- Les onglets Browser Steps et Visual Filter Selector sont de nouveau plus larges
- Les paramètres signalent désormais par son nom un proxy ou un navigateur enregistré qui est refusé parce qu’il utilise une adresse privée

**Sécurité**

- Les scripts d’autres origines ne peuvent plus lire la page des paramètres ni sa clé d’API ; seuls les flux RSS et l’API (lorsqu’elle exige une clé) autorisent encore la lecture depuis une autre origine dans le navigateur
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
