import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.71.2:0',
  releaseNotes: {
    en_US: `Updated changedetection.io to 0.71.2.

**Upgrade notes**

- \`ftp://\` URLs are no longer allowed for watches by default.
- Check for watches that use a browser or proxy configured in Settings with a private or reserved address. Those watches stop fetching after the update, even if the connection was already saved. A watch with no proxy of its own uses the default proxy from Settings, so it stops too; set it to **No proxy** to fetch directly.
- After a few wrong passwords from the same address, the login page makes you wait 10 seconds.

**Features**

- Pin a watch to the top of the watch list
- New Status column in the watch list, and a "None" filter for watches in no group
- Arabic translation and right-to-left layout support
- Better price parsing for restock monitors

**Security**

- Private-address limits now also apply at connection time
- Login headers and cookies are no longer sent to another site when a watch redirects there
- Several fixes for script injection in notifications, favicons and the price graph

[Full release notes](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.2)`,
    es_ES: `Actualizado changedetection.io a 0.71.2.

**Notas de actualización**

- Las URL \`ftp://\` ya no están permitidas por defecto en las vigilancias.
- Revisa las vigilancias que usen un navegador o proxy configurado en Ajustes con una dirección privada o reservada. Dejarán de obtener datos tras la actualización aunque la conexión ya esté guardada. Una vigilancia sin proxy propio usa el proxy predeterminado de Ajustes, así que también se detiene; elige **No proxy** para que obtenga los datos directamente.
- Tras varias contraseñas incorrectas desde la misma dirección, la página de inicio de sesión hace esperar 10 segundos.

**Funciones**

- Fijar una vigilancia en la parte superior de la lista
- Nueva columna de estado en la lista de vigilancias y un filtro "Ninguno" para las vigilancias sin grupo
- Traducción al árabe y compatibilidad con diseño de derecha a izquierda
- Mejor interpretación de precios en los monitores de existencias

**Seguridad**

- Los límites de direcciones privadas ahora también se aplican al conectar
- Los encabezados y cookies de inicio de sesión ya no se envían a otro sitio cuando una vigilancia redirige allí
- Varias correcciones de inyección de scripts en notificaciones, favicons y el gráfico de precios

[Notas completas de la versión](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.2)`,
    de_DE: `changedetection.io auf 0.71.2 aktualisiert.

**Hinweise zum Update**

- \`ftp://\`-URLs sind für Überwachungen standardmäßig nicht mehr erlaubt.
- Prüfen Sie Überwachungen, die einen in den Einstellungen konfigurierten Browser oder Proxy mit privater oder reservierter Adresse verwenden. Nach dem Update können diese Überwachungen keine Daten mehr abrufen, auch wenn die Verbindung bereits gespeichert ist. Eine Überwachung ohne eigenen Proxy verwendet den Standard-Proxy aus den Einstellungen und ist daher ebenfalls betroffen; wählen Sie **Kein Proxy**, damit sie direkt abruft.
- Nach einigen falschen Passwörtern von derselben Adresse lässt die Anmeldeseite 10 Sekunden warten.

**Funktionen**

- Eine Überwachung oben in der Liste anheften
- Neue Statusspalte in der Überwachungsliste und ein Filter „Keine“ für Überwachungen ohne Gruppe
- Arabische Übersetzung und Unterstützung für Rechts-nach-links-Layout
- Bessere Preiserkennung für Lagerbestands-Monitore

**Sicherheit**

- Beschränkungen für private Adressen gelten jetzt auch beim Verbindungsaufbau
- Anmelde-Header und Cookies werden nicht mehr an eine andere Seite gesendet, wenn eine Überwachung dorthin weiterleitet
- Mehrere Korrekturen gegen Skript-Injektion in Benachrichtigungen, Favicons und dem Preisdiagramm

[Vollständige Versionshinweise](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.2)`,
    pl_PL: `Zaktualizowano changedetection.io do wersji 0.71.2.

**Uwagi dotyczące aktualizacji**

- Adresy \`ftp://\` nie są już domyślnie dozwolone w obserwacjach.
- Sprawdź, czy obserwacje używają skonfigurowanej w Ustawieniach przeglądarki lub serwera proxy o adresie prywatnym lub zarezerwowanym. Takie obserwacje po aktualizacji przestaną pobierać dane, nawet jeśli połączenie zapisano wcześniej. Obserwacja bez własnego proxy używa domyślnego proxy z Ustawień, więc również przestanie działać; wybierz **No proxy**, aby pobierała dane bezpośrednio.
- Po kilku błędnych hasłach z tego samego adresu strona logowania każe odczekać 10 sekund.

**Funkcje**

- Przypinanie obserwacji na górze listy
- Nowa kolumna stanu na liście obserwacji oraz filtr „Brak” dla obserwacji bez grupy
- Tłumaczenie arabskie i obsługa układu od prawej do lewej
- Lepsze rozpoznawanie cen w monitorach dostępności

**Bezpieczeństwo**

- Ograniczenia adresów prywatnych obowiązują teraz także podczas łączenia
- Nagłówki logowania i ciasteczka nie są już wysyłane do innej witryny, gdy obserwacja tam przekierowuje
- Kilka poprawek chroniących przed wstrzykiwaniem skryptów w powiadomieniach, ikonach stron i wykresie cen

[Pełne informacje o wydaniu](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.2)`,
    fr_FR: `Mise à jour de changedetection.io vers 0.71.2.

**Notes de mise à jour**

- Les URL \`ftp://\` ne sont plus autorisées par défaut pour les surveillances.
- Vérifiez les surveillances qui utilisent un navigateur ou un proxy configuré dans les Paramètres avec une adresse privée ou réservée. Elles ne récupéreront plus de données après la mise à jour, même si la connexion a déjà été enregistrée. Une surveillance sans proxy propre utilise le proxy par défaut des Paramètres et s’arrête donc aussi ; choisissez **Aucun proxy** pour qu’elle récupère les données directement.
- Après quelques mots de passe erronés depuis la même adresse, la page de connexion impose une attente de 10 secondes.

**Fonctionnalités**

- Épingler une surveillance en haut de la liste
- Nouvelle colonne de statut dans la liste des surveillances et filtre « Aucun » pour les surveillances sans groupe
- Traduction en arabe et prise en charge de la mise en page de droite à gauche
- Meilleure analyse des prix pour les moniteurs de stock

**Sécurité**

- Les limites d’adresses privées s’appliquent désormais aussi à la connexion
- Les en-têtes et cookies de connexion ne sont plus envoyés à un autre site lorsqu’une surveillance y redirige
- Plusieurs correctifs contre l’injection de scripts dans les notifications, les favicons et le graphique des prix

[Notes de version complètes](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.2)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
