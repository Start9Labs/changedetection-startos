import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.71.4:0',
  releaseNotes: {
    en_US: `Updated changedetection.io to 0.71.4.

**Features**

- Settings has a "Log out all sessions" button
- Notification activity has a "Failed" tab

**Fixes**

- A notification refused for a setting is retried at startup once the setting is fixed
- The watch list loads much faster with very many watches
- A check that never finishes fetching is stopped after 5 minutes instead of holding up other watches
- Large pages checked with XPath filters no longer freeze the app after each check

**Security**

- Several fixes for script injection in the difference view, notifications and the edit page
- Notification headers and payload values are hidden in notification activity and from MCP clients
- Templates can no longer exhaust memory or run without end

[Full release notes](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.4)`,
    es_ES: `Actualizado changedetection.io a 0.71.4.

**Novedades**

- La configuración tiene un botón "Log out all sessions" para cerrar todas las sesiones
- La actividad de notificaciones tiene una pestaña "Failed" con las fallidas

**Correcciones**

- Una notificación rechazada por una configuración se reintenta al iniciar una vez corregida la configuración
- La lista de monitores carga mucho más rápido con muchísimos monitores
- Una comprobación que nunca termina de descargar se detiene a los 5 minutos en lugar de bloquear a los demás monitores
- Las páginas grandes comprobadas con filtros XPath ya no congelan la aplicación tras cada comprobación

**Seguridad**

- Varias correcciones de inyección de scripts en la vista de diferencias, las notificaciones y la página de edición
- Los valores de cabeceras y contenido de las notificaciones se ocultan en la actividad de notificaciones y a los clientes MCP
- Las plantillas ya no pueden agotar la memoria ni ejecutarse sin fin

[Notas completas de la versión](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.4)`,
    de_DE: `changedetection.io auf 0.71.4 aktualisiert.

**Neuerungen**

- Die Einstellungen haben eine Schaltfläche "Log out all sessions", die alle Sitzungen abmeldet
- Die Benachrichtigungsaktivität hat einen Tab "Failed" für fehlgeschlagene Benachrichtigungen

**Fehlerbehebungen**

- Eine wegen einer Einstellung abgelehnte Benachrichtigung wird beim Start erneut versucht, sobald die Einstellung korrigiert ist
- Die Überwachungsliste lädt bei sehr vielen Überwachungen deutlich schneller
- Eine Prüfung, deren Abruf nie endet, wird nach 5 Minuten abgebrochen, statt andere Überwachungen aufzuhalten
- Große Seiten mit XPath-Filtern frieren die App nach jeder Prüfung nicht mehr ein

**Sicherheit**

- Mehrere Korrekturen gegen Skript-Injektion in der Differenzansicht, in Benachrichtigungen und auf der Bearbeitungsseite
- Header- und Nutzdatenwerte von Benachrichtigungen werden in der Benachrichtigungsaktivität und vor MCP-Clients verborgen
- Vorlagen können den Speicher nicht mehr erschöpfen oder endlos laufen

[Vollständige Versionshinweise](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.4)`,
    pl_PL: `Zaktualizowano changedetection.io do wersji 0.71.4.

**Nowości**

- Ustawienia mają przycisk "Log out all sessions", który wylogowuje wszystkie sesje
- Aktywność powiadomień ma kartę "Failed" z nieudanymi powiadomieniami

**Poprawki**

- Powiadomienie odrzucone z powodu ustawienia jest ponawiane przy starcie po poprawieniu ustawienia
- Lista obserwacji ładuje się znacznie szybciej przy bardzo wielu obserwacjach
- Sprawdzenie, którego pobieranie nigdy się nie kończy, jest przerywane po 5 minutach zamiast blokować inne obserwacje
- Duże strony sprawdzane filtrami XPath nie zamrażają już aplikacji po każdym sprawdzeniu

**Bezpieczeństwo**

- Kilka poprawek wstrzykiwania skryptów w widoku różnic, powiadomieniach i na stronie edycji
- Wartości nagłówków i treści powiadomień są ukryte w aktywności powiadomień i przed klientami MCP
- Szablony nie mogą już wyczerpać pamięci ani działać bez końca

[Pełne informacje o wydaniu](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.4)`,
    fr_FR: `Mise à jour de changedetection.io vers 0.71.4.

**Nouveautés**

- Les paramètres ont un bouton "Log out all sessions" qui déconnecte toutes les sessions
- L’activité des notifications a un onglet "Failed" pour les notifications en échec

**Corrections**

- Une notification refusée à cause d’un paramètre est retentée au démarrage une fois le paramètre corrigé
- La liste des surveillances se charge bien plus vite avec un très grand nombre de surveillances
- Une vérification dont le téléchargement ne se termine jamais est arrêtée après 5 minutes au lieu de bloquer les autres surveillances
- Les grandes pages vérifiées avec des filtres XPath ne figent plus l’application après chaque vérification

**Sécurité**

- Plusieurs corrections d’injection de scripts dans la vue des différences, les notifications et la page de modification
- Les valeurs des en-têtes et du contenu des notifications sont masquées dans l’activité des notifications et aux clients MCP
- Les modèles ne peuvent plus épuiser la mémoire ni s’exécuter sans fin

[Notes de version complètes](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.4)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
