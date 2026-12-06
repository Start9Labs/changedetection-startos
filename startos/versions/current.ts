import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.71.1:0',
  releaseNotes: {
    en_US: `Updated changedetection.io to 0.71.1.

**Upgrade notes**

- If you set a password with Manage Access, everyone is signed out once after updating. Log in again with the same password.
- Failed notifications are now retried and kept under Settings > Notifications, with a failed count in the menu.
- Watches notified only through a group now also receive error alerts for a missing filter or a failed browser step. Choose where they go with the new "Where to send errors?" setting.

**Features**

- Groups can set the fetch method, proxy, recheck time and schedule for their watches, and send their own notifications
- Filter the watch list by several groups at once, or by browser
- Export selected watches as a CSV report
- Reorder Browser Steps

**Security**

- Fixes 10 security advisories, including login checks on live updates and on screenshot, favicon and selector data
- Changing the password signs out all other sessions

[Full release notes](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.1)`,
    es_ES: `Actualizado changedetection.io a 0.71.1.

**Notas de actualización**

- Si estableció una contraseña con Gestionar acceso, todos los usuarios cierran sesión una vez tras la actualización. Vuelva a iniciar sesión con la misma contraseña.
- Las notificaciones fallidas ahora se reintentan y se guardan en Settings > Notifications, con un contador de fallos en el menú.
- Las vigilancias notificadas solo a través de un grupo ahora también reciben alertas de error por un filtro ausente o un paso de navegador fallido. Elija adónde se envían con el nuevo ajuste "Where to send errors?".

**Novedades**

- Los grupos pueden definir el método de obtención, el proxy, el intervalo y el horario de comprobación de sus vigilancias, y enviar sus propias notificaciones
- Filtre la lista de vigilancias por varios grupos a la vez o por navegador
- Exporte las vigilancias seleccionadas como informe CSV
- Reordene los Browser Steps

**Seguridad**

- Corrige 10 avisos de seguridad, incluidas comprobaciones de inicio de sesión en las actualizaciones en vivo y en los datos de capturas, favicons y selectores
- Cambiar la contraseña cierra todas las demás sesiones

[Notas completas](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.1)`,
    de_DE: `changedetection.io auf 0.71.1 aktualisiert.

**Hinweise zum Update**

- Wenn Sie mit Zugriff verwalten ein Passwort gesetzt haben, werden nach dem Update einmalig alle abgemeldet. Melden Sie sich mit demselben Passwort erneut an.
- Fehlgeschlagene Benachrichtigungen werden jetzt erneut versucht und unter Settings > Notifications aufbewahrt, mit einem Fehlerzähler im Menü.
- Überwachungen, die nur über eine Gruppe benachrichtigt werden, erhalten jetzt auch Fehlermeldungen bei fehlendem Filter oder fehlgeschlagenem Browser-Schritt. Wählen Sie das Ziel mit der neuen Einstellung "Where to send errors?".

**Neuerungen**

- Gruppen können Abrufmethode, Proxy, Prüfintervall und Zeitplan ihrer Überwachungen festlegen und eigene Benachrichtigungen senden
- Überwachungsliste nach mehreren Gruppen gleichzeitig oder nach Browser filtern
- Ausgewählte Überwachungen als CSV-Bericht exportieren
- Browser Steps neu anordnen

**Sicherheit**

- Behebt 10 Sicherheitshinweise, darunter Anmeldeprüfungen bei Live-Aktualisierungen sowie bei Screenshot-, Favicon- und Selektordaten
- Eine Passwortänderung meldet alle anderen Sitzungen ab

[Vollständige Versionshinweise](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.1)`,
    pl_PL: `Zaktualizowano changedetection.io do 0.71.1.

**Uwagi dotyczące aktualizacji**

- Jeśli ustawiono hasło akcją Zarządzaj dostępem, po aktualizacji wszyscy zostaną jednorazowo wylogowani. Zaloguj się ponownie tym samym hasłem.
- Nieudane powiadomienia są teraz ponawiane i przechowywane w Settings > Notifications, z licznikiem niepowodzeń w menu.
- Obserwacje powiadamiane tylko przez grupę otrzymują teraz także alerty o błędach przy braku filtra lub nieudanym kroku przeglądarki. Wybierz miejsce docelowe w nowym ustawieniu "Where to send errors?".

**Nowości**

- Grupy mogą ustawiać metodę pobierania, proxy, częstotliwość i harmonogram sprawdzania swoich obserwacji oraz wysyłać własne powiadomienia
- Filtrowanie listy obserwacji według kilku grup naraz lub według przeglądarki
- Eksport wybranych obserwacji jako raport CSV
- Zmiana kolejności Browser Steps

**Bezpieczeństwo**

- Naprawia 10 problemów bezpieczeństwa, w tym sprawdzanie logowania przy aktualizacjach na żywo oraz dla danych zrzutów ekranu, favicon i selektorów
- Zmiana hasła wylogowuje wszystkie pozostałe sesje

[Pełne informacje o wydaniu](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.1)`,
    fr_FR: `Mise à jour de changedetection.io vers 0.71.1.

**Notes de mise à jour**

- Si vous avez défini un mot de passe avec Gérer l'accès, tout le monde est déconnecté une fois après la mise à jour. Reconnectez-vous avec le même mot de passe.
- Les notifications en échec sont désormais réessayées et conservées dans Settings > Notifications, avec un compteur d'échecs dans le menu.
- Les surveillances notifiées uniquement via un groupe reçoivent désormais aussi les alertes d'erreur pour un filtre manquant ou une étape de navigateur en échec. Choisissez leur destination avec le nouveau réglage "Where to send errors?".

**Nouveautés**

- Les groupes peuvent définir la méthode de récupération, le proxy, la fréquence et le calendrier de vérification de leurs surveillances, et envoyer leurs propres notifications
- Filtrer la liste des surveillances par plusieurs groupes à la fois ou par navigateur
- Exporter les surveillances sélectionnées en rapport CSV
- Réordonner les Browser Steps

**Sécurité**

- Corrige 10 avis de sécurité, dont des contrôles de connexion sur les mises à jour en direct et sur les données de captures d'écran, de favicons et de sélecteurs
- Changer le mot de passe déconnecte toutes les autres sessions

[Notes de version complètes](https://github.com/dgtlmoon/changedetection.io/releases/tag/0.71.1)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
