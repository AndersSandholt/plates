// App text in the built-in languages: English | Danish | German | Spanish | French
const UI_LANGS=['da','de','es','fr'];
const UI=`Set #|Sæt #|Satz #|Serie #|Série #
Note for set #|Note til sæt #|Notiz zu Satz #|Nota de la serie #|Note pour la série #
Note for this set|Note til dette sæt|Notiz zu diesem Satz|Nota de esta serie|Note pour cette série
Write how many reps you did first.|Skriv først, hvor mange gentagelser du tog.|Trage zuerst deine Wiederholungen ein.|Escribe primero cuántas repeticiones hiciste.|Note d’abord combien de répétitions tu as faites.
Write your time for this set first.|Skriv først din tid for sættet.|Trage zuerst deine Zeit für den Satz ein.|Escribe primero el tiempo de la serie.|Note d’abord ton temps pour la série.
# × any|# × frit antal|# × beliebig|# × libre|# × libre
any|frit|beliebig|libre|libre
Leave reps empty if you want to do a different number each time.|Lad gentagelser stå tomt, hvis du vil tage et forskelligt antal hver gang.|Lass die Wiederholungen leer, wenn du jedes Mal unterschiedlich viele machen willst.|Deja las repeticiones vacías si quieres hacer un número distinto cada vez.|Laisse les répétitions vides si tu veux en faire un nombre différent à chaque fois.
Your own way|På din egen måde|Auf deine Art|A tu manera|À ta façon
Forget the plan and write down what you lifted, with your own exercises, sets, reps and notes.|Glem planen, og skriv, hvad du løftede, med dine egne øvelser, sæt, gentagelser og noter.|Vergiss den Plan und schreib auf, was du gehoben hast, mit eigenen Übungen, Sätzen, Wiederholungen und Notizen.|Olvida el plan y anota lo que levantaste, con tus ejercicios, series, repeticiones y notas.|Oublie le plan et note ce que tu as soulevé, avec tes exercices, séries, répétitions et notes.
Start empty workout|Start tom træning|Leeres Training starten|Empezar entreno vacío|Commencer une séance vide
Add a past workout|Tilføj en tidligere træning|Früheres Training eintragen|Añadir un entreno pasado|Ajouter une séance passée
Past workout|Tidligere træning|Früheres Training|Entreno pasado|Séance passée
Edit workout|Rediger træning|Training bearbeiten|Editar entreno|Modifier la séance
Write what you lifted. Sets without reps are left out.|Skriv, hvad du løftede. Sæt uden gentagelser kommer ikke med.|Schreib auf, was du gehoben hast. Sätze ohne Wiederholungen werden weggelassen.|Escribe lo que levantaste. Las series sin repeticiones no se guardan.|Note ce que tu as soulevé. Les séries sans répétitions sont ignorées.
Cancel|Annuller|Abbrechen|Cancelar|Annuler
Save workout|Gem træning|Training speichern|Guardar entreno|Enregistrer la séance
Notes|Noter|Notizen|Notas|Notes
Your last note|Din seneste note|Deine letzte Notiz|Tu última nota|Ta dernière note
Felt easy, seat on #, go heavier next time|Føltes let, sæde på #, tungere næste gang|Ging leicht, Sitz auf #, nächstes Mal schwerer|Fácil, asiento en #, más peso la próxima|Facile, siège sur #, plus lourd la prochaine fois
Add more|Tilføj mere|Mehr hinzufügen|Añadir más|Ajouter autre chose
What did you train?|Hvad trænede du?|Was hast du trainiert?|¿Qué entrenaste?|Qu’as-tu travaillé ?
Write it as text|Skriv det som tekst|Als Text schreiben|Escribirlo como texto|L’écrire en texte
Notes for the whole workout|Noter til hele træningen|Notizen zum ganzen Training|Notas de todo el entreno|Notes pour toute la séance
Slept badly, but good energy|Sov dårligt, men god energi|Schlecht geschlafen, aber viel Energie|Dormí mal, pero con energía|Mal dormi, mais bonne énergie
Search, or write your own|Søg, eller skriv din egen|Suchen oder eigene schreiben|Busca o escribe el tuyo|Cherche ou écris le tien
Add my own:|Tilføj min egen:|Eigene hinzufügen:|Añadir el mío:|Ajouter le mien :
You’ve done before|Du har lavet før|Schon gemacht|Ya los has hecho|Déjà faits
One exercise per line|Én øvelse pr. linje|Eine Übung pro Zeile|Un ejercicio por línea|Un exercice par ligne
Write #x# for # sets of # reps, or #x# for # kg and # reps. Words at the end are saved as a note. You can correct everything afterwards.|Skriv #x# for # sæt med # gentagelser, eller #x# for # kg og # gentagelser. Ord til sidst gemmes som en note. Du kan rette det hele bagefter.|Schreib #x# für # Sätze mit # Wiederholungen oder #x# für # kg und # Wiederholungen. Wörter am Ende werden als Notiz gespeichert. Du kannst danach alles ändern.|Escribe #x# para # series de # repeticiones, o #x# para # kg y # repeticiones. Las palabras del final se guardan como nota. Luego puedes corregirlo todo.|Écris #x# pour # séries de # répétitions, ou #x# pour # kg et # répétitions. Les mots à la fin sont gardés en note. Tu peux tout corriger ensuite.
Write #x# for # sets of # reps, or #x# for # lb and # reps. Words at the end are saved as a note. You can correct everything afterwards.|Skriv #x# for # sæt med # gentagelser, eller #x# for # lb og # gentagelser. Ord til sidst gemmes som en note. Du kan rette det hele bagefter.|Schreib #x# für # Sätze mit # Wiederholungen oder #x# für # lb und # Wiederholungen. Wörter am Ende werden als Notiz gespeichert. Du kannst danach alles ändern.|Escribe #x# para # series de # repeticiones, o #x# para # lb y # repeticiones. Las palabras del final se guardan como nota. Luego puedes corregirlo todo.|Écris #x# pour # séries de # répétitions, ou #x# pour # lb et # répétitions. Les mots à la fin sont gardés en note. Tu peux tout corriger ensuite.
Add to workout|Tilføj til træningen|Zum Training hinzufügen|Añadir al entreno|Ajouter à la séance
# exercises added|# øvelser tilføjet|# Übungen hinzugefügt|# ejercicios añadidos|# exercices ajoutés
Write at least one exercise first.|Skriv mindst én øvelse først.|Schreib zuerst mindestens eine Übung.|Escribe primero al menos un ejercicio.|Écris d’abord au moins un exercice.
Edit sets and notes|Rediger sæt og noter|Sätze und Notizen bearbeiten|Editar series y notas|Modifier séries et notes
Some sets are empty. Only sets you ticked or filled in are saved.|Nogle sæt er tomme. Kun sæt, du har krydset af eller udfyldt, gemmes.|Einige Sätze sind leer. Nur abgehakte oder ausgefüllte Sätze werden gespeichert.|Hay series vacías. Solo se guardan las marcadas o rellenadas.|Certaines séries sont vides. Seules les séries cochées ou remplies sont enregistrées.
Finish the workout you have open first.|Afslut først den træning, du har åben.|Beende zuerst dein offenes Training.|Termina primero el entreno que tienes abierto.|Termine d’abord la séance en cours.
Changes discarded|Ændringer kasseret|Änderungen verworfen|Cambios descartados|Modifications abandonnées
Write the reps for at least one set first.|Skriv gentagelserne for mindst ét sæt først.|Trage zuerst bei mindestens einem Satz die Wiederholungen ein.|Escribe primero las repeticiones de al menos una serie.|Note d’abord les répétitions d’au moins une série.
Check the date.|Tjek datoen.|Prüfe das Datum.|Revisa la fecha.|Vérifie la date.
Remove set #|Fjern sæt #|Satz # entfernen|Quitar serie #|Retirer la série #
Iron plate|Jernskive|Eisenscheibe|Disco de hierro|Disque en fonte
Steel plate|Stålskive|Stahlscheibe|Disco de acero|Disque en acier
Blue plate|Blå skive|Blaue Scheibe|Disco azul|Disque bleu
Red plate|Rød skive|Rote Scheibe|Disco rojo|Disque rouge
Chrome plate|Kromskive|Chromscheibe|Disco cromado|Disque chromé
{} at level #|{} på niveau #|{} ab Level #|{} en el nivel #|{} au niveau #
Weight plate|Vægtskive|Hantelscheibe|Disco de pesas|Disque de musculation
Weight plate with four rings that fill as you train, eat and drink|Vægtskive med fire ringe, der fyldes, når du træner, spiser og drikker|Hantelscheibe mit vier Ringen, die sich beim Trainieren, Essen und Trinken füllen|Disco con cuatro anillos que se llenan al entrenar, comer y beber|Disque avec quatre anneaux qui se remplissent quand tu t’entraînes, manges et bois
Front and back of a body with today’s muscles lit up|Krop set forfra og bagfra, hvor dagens muskler lyser op|Körper von vorn und hinten mit den Muskeln des Tages|Cuerpo por delante y por detrás con los músculos del día iluminados|Corps de face et de dos avec les muscles du jour en évidence
Dinner plate showing the day’s calories|Tallerken med dagens kalorier|Teller mit den Kalorien des Tages|Plato con las calorías del día|Assiette avec les calories du jour
Medals|Medaljer|Medaillen|Medallas|Médailles
Won|Vundet|Gewonnen|Ganada|Gagnée
First workout|Første træning|Erstes Training|Primer entreno|Première séance
First new best|Første rekord|Erste Bestleistung|Primer récord|Premier record
# days in a row|# dage i træk|# Tage in Folge|# días seguidos|# jours d’affilée
# workouts|# træninger|# Trainings|# entrenos|# séances
# kg lifted|# kg løftet|# kg gehoben|# kg levantados|# kg soulevés
# lb lifted|# lb løftet|# lb gehoben|# lb levantadas|# lb soulevées
# of # sets|# af # sæt|# von # Sätzen|# de # series|# sur # séries
Move or back up my data|Flyt eller sikkerhedskopiér mine data|Meine Daten übertragen oder sichern|Mover o guardar una copia de mis datos|Transférer ou sauvegarder mes données
Move or back up|Flyt eller sikkerhedskopiér|Übertragen oder sichern|Mover o copiar|Transférer ou sauvegarder
Save a copy|Gem en kopi|Kopie sichern|Guardar una copia|Garder une copie
Copy your plan, meals and logs as text. Paste it into Plates on another device, or keep it in Notes as a backup.|Kopiér din plan, måltider og registreringer som tekst. Sæt den ind i Plates på en anden enhed, eller gem den i Noter som backup.|Kopiere Plan, Mahlzeiten und Einträge als Text. Füge ihn in Plates auf einem anderen Gerät ein oder bewahre ihn in Notizen auf.|Copia tu plan, comidas y registros como texto. Pégalo en Plates en otro dispositivo o guárdalo en Notas como copia.|Copie ton plan, tes repas et tes données en texte. Colle-le dans Plates sur un autre appareil ou garde-le dans Notes.
Copy my data|Kopiér mine data|Meine Daten kopieren|Copiar mis datos|Copier mes données
Bring in a copy|Hent en kopi ind|Kopie einfügen|Traer una copia|Importer une copie
Paste your copied data|Sæt dine kopierede data ind|Kopierte Daten einfügen|Pega tus datos copiados|Colle tes données copiées
This replaces what is in Plates here.|Det erstatter det, der er i Plates her.|Das ersetzt, was hier in Plates ist.|Esto reemplaza lo que hay aquí en Plates.|Cela remplace ce qui est dans Plates ici.
Bring in my data|Hent mine data ind|Meine Daten übernehmen|Traer mis datos|Importer mes données
I already have a plan|Jeg har allerede en plan|Ich habe schon einen Plan|Ya tengo un plan|J’ai déjà un plan
Copied. Now paste it in Plates on your other device.|Kopieret. Sæt det nu ind i Plates på din anden enhed.|Kopiert. Füge es jetzt in Plates auf dem anderen Gerät ein.|Copiado. Ahora pégalo en Plates en tu otro dispositivo.|Copié. Colle-le maintenant dans Plates sur ton autre appareil.
Copying was blocked. Select all the text in the box and copy it.|Kopiering blev blokeret. Markér al teksten i feltet, og kopiér den.|Kopieren wurde blockiert. Markiere den ganzen Text im Feld und kopiere ihn.|Se bloqueó la copia. Selecciona todo el texto del cuadro y cópialo.|La copie a été bloquée. Sélectionne tout le texte du champ et copie-le.
That isn’t a complete Plates copy. Copy it again and paste all of it.|Det er ikke en komplet Plates-kopi. Kopiér igen, og sæt det hele ind.|Das ist keine vollständige Plates-Kopie. Kopiere sie erneut und füge alles ein.|No es una copia completa de Plates. Cópiala otra vez y pégala entera.|Ce n’est pas une copie complète de Plates. Copie-la à nouveau et colle tout.
Your data is here|Dine data er her|Deine Daten sind da|Tus datos ya están aquí|Tes données sont là
Install it first|Installér den først|Zuerst installieren|Instálala primero|Installe-la d’abord
In Safari, tap the Share button, then Add to Home Screen. Open Plates from the new icon and set it up there, because Safari and the app don’t share data.|Tryk på Del i Safari og derefter Føj til hjemmeskærm. Åbn Plates fra det nye ikon, og sæt den op der, for Safari og appen deler ikke data.|Tippe in Safari auf Teilen, dann auf Zum Home-Bildschirm. Öffne Plates über das neue Symbol und richte es dort ein, denn Safari und die App teilen keine Daten.|En Safari, toca Compartir y luego Añadir a pantalla de inicio. Abre Plates desde el nuevo icono y configúrala ahí, porque Safari y la app no comparten datos.|Dans Safari, touche Partager puis Sur l’écran d’accueil. Ouvre Plates depuis la nouvelle icône et configure-la là, car Safari et l’app ne partagent pas les données.
Tip:|Tip:|Tipp:|Consejo:|Astuce :
tap Share, then Add to Home Screen, to use Plates as an app.|tryk på Del og derefter Føj til hjemmeskærm for at bruge Plates som app.|tippe auf Teilen, dann auf Zum Home-Bildschirm, um Plates als App zu nutzen.|toca Compartir y luego Añadir a pantalla de inicio para usar Plates como app.|touche Partager puis Sur l’écran d’accueil pour utiliser Plates comme une app.
Today|I dag|Heute|Hoy|Aujourd’hui
Yesterday|I går|Gestern|Ayer|Hier
Meals|Måltider|Mahlzeiten|Comidas|Repas
Train|Træn|Training|Entrenar|Entraînement
Progress|Fremgang|Fortschritt|Progreso|Progrès
Coach|Coach|Coach|Coach|Coach
Profile|Profil|Profil|Perfil|Profil
Main|Hovedmenu|Hauptmenü|Menú principal|Menu principal
Language|Sprog|Sprache|Idioma|Langue
Details|Detaljer|Details|Detalles|Détails
Loading your plan…|Henter din plan…|Dein Plan wird geladen…|Cargando tu plan…|Chargement de ton plan…
Close|Luk|Schließen|Cerrar|Fermer
Undo|Fortryd|Rückgängig|Deshacer|Annuler
Retry|Prøv igen|Erneut versuchen|Reintentar|Réessayer
Save|Gem|Speichern|Guardar|Enregistrer
Saved|Gemt|Gespeichert|Guardado|Enregistré
Edit|Rediger|Bearbeiten|Editar|Modifier
Edit {}|Rediger {}|{} bearbeiten|Editar {}|Modifier {}
Delete|Slet|Löschen|Eliminar|Supprimer
Delete {}|Slet {}|{} löschen|Eliminar {}|Supprimer {}
Remove|Fjern|Entfernen|Quitar|Retirer
Remove {}|Fjern {}|{} entfernen|Quitar {}|Retirer {}
Change|Skift|Ändern|Cambiar|Changer
Change {}|Skift {}|{} ändern|Cambiar {}|Changer {}
Changed to {}|Skiftet til {}|Geändert zu {}|Cambiado a {}|Remplacé par {}
Use|Brug|Nehmen|Usar|Choisir
Use {}|Brug {}|{} nehmen|Usar {}|Choisir {}
Use this|Brug denne|Das nehmen|Usar este|Choisir celui-ci
Add|Tilføj|Hinzufügen|Añadir|Ajouter
Add {}|Tilføj {}|{} hinzufügen|Añadir {}|Ajouter {}
Add this|Tilføj denne|Das hinzufügen|Añadir este|Ajouter celui-ci
{} added|{} tilføjet|{} hinzugefügt|{} añadido|{} ajouté
Added {}|{} tilføjet|{} hinzugefügt|{} añadido|{} ajouté
{} is in|{} er med|{} ist drin|{} está en tu plan|{} est dans ton programme
{} is now {}|{} er nu {}|{} ist jetzt {}|{} ahora es {}|{} : maintenant {}
Level #|Niveau #|Level #|Nivel #|Niveau #
# / # XP|# / # XP|# / # XP|# / # XP|# / # XP
+# XP|+# XP|+# XP|+# XP|+# XP
total XP|XP i alt|XP gesamt|XP en total|XP au total
day streak|dage i træk|Tage in Folge|días seguidos|jours d’affilée
# day streak|# dage i træk|# Tage in Folge|# días seguidos|# jours d’affilée
Barbell with four plates that fill as you train, eat and drink|Vægtstang med fire skiver, der fyldes, når du træner, spiser og drikker|Langhantel mit vier Scheiben, die sich beim Trainieren, Essen und Trinken füllen|Barra con cuatro discos que se llenan al entrenar, comer y beber|Barre avec quatre disques qui se remplissent quand tu t’entraînes, manges et bois
Rest day|Hviledag|Ruhetag|Día de descanso|Jour de repos
Rest|Hvile|Pause|Descanso|Repos
rest|hvile|Ruhetag|descanso|repos
Rest #|Pause #|Pause #|Descanso #|Repos #
Done|Færdig|Fertig|Hecho|Terminé
{} done|{} færdig|{} erledigt|{} completado|{} terminé
training|træning|Training|entreno|entraînement
sets|sæt|Sätze|series|séries
Sets|Sæt|Sätze|Series|Séries
exercises|øvelser|Übungen|ejercicios|exercices
g protein|g protein|g Eiweiß|g de proteína|g de protéines
g carbs|g kulhydrat|g Kohlenhydrate|g de carbohidratos|g de glucides
g fat|g fedt|g Fett|g de grasa|g de lipides
# g protein|# g protein|# g Eiweiß|# g de proteína|# g de protéines
glasses water|glas vand|Gläser Wasser|vasos de agua|verres d’eau
of # kcal|af # kcal|von # kcal|de # kcal|sur # kcal
Continue workout|Fortsæt træning|Training fortsetzen|Seguir entrenando|Reprendre la séance
Start workout|Start træning|Training starten|Empezar entreno|Commencer la séance
See program|Se program|Programm ansehen|Ver programa|Voir le programme
Start|Start|Start|Empezar|Commencer
Saved in this browser only. Sign in to Claude and reopen the page to keep your data on every device.|Kun gemt i denne browser. Log ind på Claude, og åbn siden igen for at have dine data på alle enheder.|Nur in diesem Browser gespeichert. Melde dich bei Claude an und öffne die Seite neu, um deine Daten auf allen Geräten zu haben.|Guardado solo en este navegador. Inicia sesión en Claude y vuelve a abrir la página para tener tus datos en todos tus dispositivos.|Enregistré dans ce navigateur seulement. Connecte-toi à Claude et rouvre la page pour garder tes données sur tous tes appareils.
Today’s goals|Dagens mål|Ziele für heute|Objetivos de hoy|Objectifs du jour
Workout done|Træning klaret|Training geschafft|Entreno hecho|Séance terminée
Do your workout: {}|Gennemfør din træning: {}|Mach dein Training: {}|Haz tu entreno: {}|Fais ta séance : {}
Activity logged|Aktivitet registreret|Aktivität eingetragen|Actividad registrada|Activité enregistrée
Eat # g protein|Spis # g protein|Iss # g Eiweiß|Come # g de proteína|Mange # g de protéines
# g so far|# g indtil nu|Bisher # g|# g hasta ahora|# g pour l’instant
# so far|# indtil nu|Bisher #|# hasta ahora|# pour l’instant
Drink # glasses of water|Drik # glas vand|Trink # Gläser Wasser|Bebe # vasos de agua|Bois # verres d’eau
Eat # planned meals|Spis # planlagte måltider|Iss # geplante Mahlzeiten|Come # comidas del plan|Mange # repas prévus
# ticked|# krydset af|# abgehakt|# marcadas|# cochés
Log|Registrer|Eintragen|Registrar|Noter
+ Glass|+ Glas|+ Glas|+ Vaso|+ Verre
One glass less|Et glas mindre|Ein Glas weniger|Un vaso menos|Un verre de moins
Finish # goals a day to keep your streak. Rest days count too.|Klar # mål om dagen for at holde din stime. Hviledage tæller også.|Schaffe # Ziele am Tag, um deine Serie zu halten. Ruhetage zählen auch.|Cumple # objetivos al día para mantener tu racha. Los días de descanso también cuentan.|Atteins # objectifs par jour pour garder ta série. Les jours de repos comptent aussi.
Start a reset|Start et reset|Starte einen Reset|Empieza un reinicio|Commence un nouveau départ
Pick a few daily habits and stick with them for #, # or # days, next to your training and food.|Vælg et par daglige vaner, og hold fast i dem i #, # eller # dage ved siden af din træning og mad.|Wähle ein paar tägliche Gewohnheiten und bleib #, # oder # Tage dran, neben Training und Ernährung.|Elige unos hábitos diarios y mantenlos durante #, # o # días, junto con tu entreno y tu comida.|Choisis quelques habitudes et tiens-les #, # ou # jours, en plus de l’entraînement et des repas.
Choose my habits|Vælg mine vaner|Gewohnheiten wählen|Elegir mis hábitos|Choisir mes habitudes
Day # of #|Dag # af #|Tag # von #|Día # de #|Jour # sur #
Day # starts now|Dag # starter nu|Tag # beginnt jetzt|El día # empieza ahora|Le jour # commence maintenant
# days done|# dage gennemført|# Tage geschafft|# días completados|# jours accomplis
You reached the end of your reset. Keep the habits you like and start a new round.|Du nåede i mål med dit reset. Behold de vaner, du kan lide, og start en ny runde.|Du hast deinen Reset geschafft. Behalte die Gewohnheiten, die dir gefallen, und starte eine neue Runde.|Has llegado al final de tu reinicio. Quédate con los hábitos que te gustan y empieza otra ronda.|Tu es au bout de ton nouveau départ. Garde les habitudes que tu aimes et recommence un tour.
Start a new round|Start en ny runde|Neue Runde starten|Empezar otra ronda|Commencer un nouveau tour
# days with every habit done. Missed one? Carry on today, you don’t start over.|# dage med alle vaner klaret. Missede du en? Fortsæt i dag, du starter ikke forfra.|# Tage mit allen Gewohnheiten geschafft. Einen verpasst? Mach heute weiter, du fängst nicht von vorn an.|# días con todos los hábitos hechos. ¿Te saltaste uno? Sigue hoy, no empiezas de cero.|# jours avec toutes les habitudes faites. Un oubli ? Continue aujourd’hui, tu ne repars pas de zéro.
# day with every habit done. Missed one? Carry on today, you don’t start over.|# dag med alle vaner klaret. Missede du en? Fortsæt i dag, du starter ikke forfra.|# Tag mit allen Gewohnheiten geschafft. Einen verpasst? Mach heute weiter, du fängst nicht von vorn an.|# día con todos los hábitos hechos. ¿Te saltaste uno? Sigue hoy, no empiezas de cero.|# jour avec toutes les habitudes faites. Un oubli ? Continue aujourd’hui, tu ne repars pas de zéro.
Sleep # hours|Sov # timer|# Stunden schlafen|Dormir # horas|Dormir # heures
Walk # minutes|Gå # minutter|# Minuten gehen|Caminar # minutos|Marcher # minutes
Read # pages|Læs # sider|# Seiten lesen|Leer # páginas|Lire # pages
No phone for the first # minutes|Ingen telefon de første # minutter|Die ersten # Minuten kein Handy|Sin móvil los primeros # minutos|Pas de téléphone les # premières minutes
Stretch for # minutes|Stræk ud i # minutter|# Minuten dehnen|Estirar # minutos|S’étirer # minutes
Eat vegetables with two meals|Spis grøntsager til to måltider|Zu zwei Mahlzeiten Gemüse essen|Comer verdura en dos comidas|Manger des légumes à deux repas
No sugary drinks|Ingen sukkerholdige drikke|Keine zuckerhaltigen Getränke|Sin bebidas azucaradas|Pas de boissons sucrées
Tidy up for # minutes|Ryd op i # minutter|# Minuten aufräumen|Ordenar # minutos|Ranger # minutes
Your reset|Dit reset|Dein Reset|Tu reinicio|Ton nouveau départ
Daily habits|Daglige vaner|Tägliche Gewohnheiten|Hábitos diarios|Habitudes quotidiennes
My own habits, one per line|Mine egne vaner, én pr. linje|Eigene Gewohnheiten, eine pro Zeile|Mis propios hábitos, uno por línea|Mes propres habitudes, une par ligne
Practice guitar|Øv guitar|Gitarre üben|Practicar guitarra|Jouer de la guitare
Length|Længde|Dauer|Duración|Durée
# days|# dage|# Tage|# días|# jours
Three or four habits are easier to keep than eight.|Tre eller fire vaner er nemmere at holde end otte.|Drei oder vier Gewohnheiten hält man leichter durch als acht.|Tres o cuatro hábitos son más fáciles de mantener que ocho.|Trois ou quatre habitudes se tiennent mieux que huit.
Save changes|Gem ændringer|Änderungen speichern|Guardar cambios|Enregistrer les changements
Start today|Start i dag|Heute starten|Empezar hoy|Commencer aujourd’hui
End this reset|Afslut dette reset|Reset beenden|Terminar este reinicio|Arrêter ce nouveau départ
Reset ended|Reset afsluttet|Reset beendet|Reinicio terminado|Nouveau départ arrêté
Reset updated|Reset opdateret|Reset aktualisiert|Reinicio actualizado|Nouveau départ mis à jour
Pick at least one habit.|Vælg mindst én vane.|Wähle mindestens eine Gewohnheit.|Elige al menos un hábito.|Choisis au moins une habitude.
Today’s meals|Dagens måltider|Mahlzeiten heute|Comidas de hoy|Repas du jour
Log other food|Registrer anden mad|Anderes Essen eintragen|Registrar otra comida|Noter un autre aliment
Quick log|Hurtig registrering|Schnell eintragen|Registro rápido|Saisie rapide
Water|Vand|Wasser|Agua|Eau
# glass is about # ml|# glas er ca. # ml|# Glas sind etwa # ml|# vaso son unos # ml|# verre fait environ # ml
Body weight, {}|Kropsvægt, {}|Körpergewicht, {}|Peso corporal, {}|Poids, {}
Body weight|Kropsvægt|Körpergewicht|Peso corporal|Poids
Save weight|Gem vægt|Gewicht speichern|Guardar peso|Enregistrer le poids
Update weight|Opdater vægt|Gewicht ändern|Actualizar peso|Mettre à jour le poids
Logged today: {}|Registreret i dag: {}|Heute eingetragen: {}|Registrado hoy: {}|Noté aujourd’hui : {}
Weight saved|Vægt gemt|Gewicht gespeichert|Peso guardado|Poids enregistré
Enter a weight first.|Skriv en vægt først.|Gib zuerst ein Gewicht ein.|Escribe primero un peso.|Saisis d’abord un poids.
Next session:|Næste træning:|Nächstes Training:|Próximo entreno:|Prochaine séance :
, tomorrow.|, i morgen.|, morgen.|, mañana.|, demain.
You’re under #, so calories stay at maintenance: your body still needs fuel to grow.|Du er under #, så kalorierne holdes på vedligehold: din krop har stadig brug for energi til at vokse.|Du bist unter #, daher bleiben die Kalorien auf Erhaltung: Dein Körper braucht noch Energie zum Wachsen.|Tienes menos de # años, así que las calorías se quedan en mantenimiento: tu cuerpo todavía necesita energía para crecer.|Tu as moins de # ans, les calories restent donc au maintien : ton corps a encore besoin d’énergie pour grandir.
Calories stay at maintenance during pregnancy and breastfeeding. Your midwife or doctor can set your exact needs.|Kalorierne holdes på vedligehold under graviditet og amning. Din jordemoder eller læge kan fastsætte dit præcise behov.|In Schwangerschaft und Stillzeit bleiben die Kalorien auf Erhaltung. Deine Hebamme oder Ärztin kann deinen genauen Bedarf bestimmen.|Las calorías se quedan en mantenimiento durante el embarazo y la lactancia. Tu matrona o médico puede fijar tus necesidades exactas.|Les calories restent au maintien pendant la grossesse et l’allaitement. Ta sage-femme ou ton médecin peut fixer tes besoins exacts.
Your weight is already on the low side for your height, so calories stay at maintenance.|Din vægt er allerede i den lave ende for din højde, så kalorierne holdes på vedligehold.|Dein Gewicht ist für deine Größe schon eher niedrig, daher bleiben die Kalorien auf Erhaltung.|Tu peso ya es más bien bajo para tu altura, así que las calorías se quedan en mantenimiento.|Ton poids est déjà plutôt bas pour ta taille, les calories restent donc au maintien.
Breakfast|Morgenmad|Frühstück|Desayuno|Petit-déjeuner
Lunch|Frokost|Mittagessen|Comida|Déjeuner
Dinner|Aftensmad|Abendessen|Cena|Dîner
Snack|Snack|Snack|Merienda|Collation
breakfast|morgenmad|Frühstück|desayuno|petit-déjeuner
lunch|frokost|Mittagessen|comida|déjeuner
dinner|aftensmad|Abendessen|cena|dîner
snack|snack|Snack|merienda|collation
{} breakfast|{}: morgenmad|{}: Frühstück|{}: desayuno|{} : petit-déjeuner
{} lunch|{}: frokost|{}: Mittagessen|{}: comida|{} : déjeuner
{} dinner|{}: aftensmad|{}: Abendessen|{}: cena|{} : dîner
{} snack|{}: snack|{}: Snack|{}: merienda|{} : collation
Every|Alle dage|Jeden Tag|Todos los días|Tous les jours
Ate {}|Spiste {}|{} gegessen|{}, comido|{}, mangé
# min|# min|# Min.|# min|# min
Nothing here fits your food rules yet.|Intet her passer til dine madregler endnu.|Hier passt noch nichts zu deinen Essensregeln.|Nada encaja todavía con tus reglas de comida.|Rien ne correspond encore à tes règles alimentaires.
Add a meal|Tilføj et måltid|Mahlzeit hinzufügen|Añadir una comida|Ajouter un repas
Meal plan|Madplan|Essensplan|Plan de comidas|Plan de repas
New week|Ny uge|Neue Woche|Semana nueva|Nouvelle semaine
kcal, target #|kcal, mål #|kcal, Ziel #|kcal, objetivo #|kcal, objectif #
g protein, target #|g protein, mål #|g Eiweiß, Ziel #|g de proteína, objetivo #|g de protéines, objectif #
g carbs, target #|g kulhydrat, mål #|g Kohlenhydrate, Ziel #|g de carbohidratos, objetivo #|g de glucides, objectif #
g fat, target #|g fedt, mål #|g Fett, Ziel #|g de grasa, objetivo #|g de lipides, objectif #
My meals|Mine måltider|Meine Mahlzeiten|Mis comidas|Mes repas
Recipes are filtered by ingredient. With an allergy, always check the labels yourself.|Opskrifter filtreres efter ingredienser. Har du allergi, så tjek altid selv varedeklarationen.|Rezepte werden nach Zutaten gefiltert. Prüfe bei einer Allergie immer selbst die Etiketten.|Las recetas se filtran por ingrediente. Si tienes alergia, revisa siempre tú las etiquetas.|Les recettes sont filtrées par ingrédient. En cas d’allergie, vérifie toujours les étiquettes toi-même.
Groceries for the week|Ugens indkøb|Einkauf für die Woche|Compra de la semana|Courses de la semaine
Copy list|Kopiér liste|Liste kopieren|Copiar lista|Copier la liste
Untick all|Fjern alle flueben|Alle Haken entfernen|Desmarcar todo|Tout décocher
List unticked|Flueben fjernet|Haken entfernt|Lista desmarcada|Liste décochée
Grocery list copied|Indkøbsliste kopieret|Einkaufsliste kopiert|Lista de la compra copiada|Liste de courses copiée
Your browser blocked copying.|Din browser blokerede kopieringen.|Dein Browser hat das Kopieren blockiert.|Tu navegador bloqueó la copia.|Ton navigateur a bloqué la copie.
Grains and dry goods|Korn og tørvarer|Getreide und Trockenwaren|Cereales y secos|Céréales et épicerie sèche
Bakery|Brød|Brot|Panadería|Boulangerie
Vegetables|Grøntsager|Gemüse|Verduras|Légumes
Fruit|Frugt|Obst|Fruta|Fruits
Meat and fish|Kød og fisk|Fleisch und Fisch|Carne y pescado|Viande et poisson
Dairy and eggs|Mejeri og æg|Milchprodukte und Eier|Lácteos y huevos|Produits laitiers et œufs
Plant-based|Plantebaseret|Pflanzlich|Vegetal|Végétal
Tins and pulses|Dåser og bælgfrugter|Konserven und Hülsenfrüchte|Conservas y legumbres|Conserves et légumineuses
Nuts, oils and sauces|Nødder, olie og saucer|Nüsse, Öle und Soßen|Frutos secos, aceites y salsas|Noix, huiles et sauces
Other ingredients|Andre ingredienser|Weitere Zutaten|Otros ingredientes|Autres ingrédients
Which country are you in?|Hvilket land er du i?|In welchem Land bist du?|¿En qué país estás?|Dans quel pays es-tu ?
Your meals will be changed to food people eat there. This replaces the current week.|Dine måltider skiftes til mad, folk spiser der. Det erstatter den nuværende uge.|Deine Mahlzeiten werden an das Essen dort angepasst. Das ersetzt die aktuelle Woche.|Tus comidas cambiarán a lo que se come allí. Esto reemplaza la semana actual.|Tes repas s’adapteront à ce qu’on mange là-bas. Cela remplace la semaine en cours.
Country|Land|Land|País|Pays
Choose your country|Vælg dit land|Wähle dein Land|Elige tu país|Choisis ton pays
Use this country|Brug dette land|Dieses Land nehmen|Usar este país|Choisir ce pays
Choose a country first.|Vælg et land først.|Wähle zuerst ein Land.|Elige primero un país.|Choisis d’abord un pays.
Writing meals from {}…|Skriver måltider fra {}…|Mahlzeiten aus {} werden geschrieben…|Escribiendo comidas de {}…|Écriture de repas de : {}…
This usually takes one to three minutes. You can keep using the app.|Det tager som regel et til tre minutter. Du kan bruge appen imens.|Das dauert meist ein bis drei Minuten. Du kannst die App weiter nutzen.|Suele tardar de uno a tres minutos. Puedes seguir usando la app.|Cela prend en général une à trois minutes. Tu peux continuer à utiliser l’appli.
Food for {}|Mad til {}|Essen für {}|Comida para {}|Cuisine pour : {}
Your week uses dishes written for your country.|Din uge bruger retter skrevet til dit land.|Deine Woche nutzt Gerichte für dein Land.|Tu semana usa platos escritos para tu país.|Ta semaine utilise des plats écrits pour ton pays.
Let the AI write a set of everyday dishes from your country, then build your week from them.|Lad AI’en skrive hverdagsretter fra dit land, og byg din uge af dem.|Lass die KI Alltagsgerichte aus deinem Land schreiben und deine Woche daraus bauen.|Deja que la IA escriba platos cotidianos de tu país y arme tu semana con ellos.|Laisse l’IA écrire des plats du quotidien de ton pays, puis composer ta semaine avec.
Your week starts from dishes common in your part of the world.|Din uge tager udgangspunkt i retter, der er almindelige i din del af verden.|Deine Woche beginnt mit Gerichten aus deiner Weltregion.|Tu semana parte de platos comunes en tu parte del mundo.|Ta semaine part de plats courants dans ta région du monde.
Write new dishes|Skriv nye retter|Neue Gerichte schreiben|Escribir platos nuevos|Écrire de nouveaux plats
Get dishes from {}|Få retter fra {}|Gerichte holen: {}|Platos de {}|Plats de : {}
Your week now uses # dishes from {}|Din uge bruger nu # retter fra {}|Deine Woche nutzt jetzt # Gerichte aus: {}|Tu semana ahora usa # platos de {}|Ta semaine utilise maintenant # plats de : {}
Not enough of those dishes fit your food rules. Try again.|For få af retterne passede til dine madregler. Prøv igen.|Zu wenige dieser Gerichte passen zu deinen Essensregeln. Versuch es noch mal.|Pocos de esos platos encajan con tus reglas de comida. Inténtalo otra vez.|Trop peu de ces plats respectent tes règles alimentaires. Réessaie.
kcal|kcal|kcal|kcal|kcal
protein|protein|Eiweiß|proteína|protéines
carbs|kulhydrat|Kohlenhydrate|carbohidratos|glucides
fat|fedt|Fett|grasa|lipides
Protein|Protein|Eiweiß|Proteína|Protéines
Carbs|Kulhydrat|Kohlenh.|Carbos|Glucides
Fat|Fedt|Fett|Grasa|Lipides
Ingredients|Ingredienser|Zutaten|Ingredientes|Ingrédients
Method, # minutes|Fremgangsmåde, # minutter|Zubereitung, # Minuten|Preparación, # minutos|Préparation, # minutes
Change meal|Skift måltid|Mahlzeit ändern|Cambiar comida|Changer de repas
Edit this meal|Rediger dette måltid|Mahlzeit bearbeiten|Editar esta comida|Modifier ce repas
Smaller portion|Mindre portion|Kleinere Portion|Ración más pequeña|Portion plus petite
Bigger portion|Større portion|Größere Portion|Ración más grande|Portion plus grande
Search by dish or ingredient|Søg efter ret eller ingrediens|Nach Gericht oder Zutat suchen|Buscar por plato o ingrediente|Chercher un plat ou un ingrédient
Chicken, rice, soup|Kylling, ris, suppe|Hähnchen, Reis, Suppe|Pollo, arroz, sopa|Poulet, riz, soupe
Use it for|Brug det til|Nehmen für|Usarla para|L’utiliser pour
{} only|Kun {}|Nur {}|Solo {}|{} seulement
Every day this week|Hver dag i denne uge|Jeden Tag diese Woche|Todos los días de esta semana|Tous les jours cette semaine
Add my own meal|Tilføj mit eget måltid|Eigene Mahlzeit hinzufügen|Añadir mi propia comida|Ajouter mon propre repas
Surprise me|Overrask mig|Überrasch mich|Sorpréndeme|Surprends-moi
Or tell the AI what you want|Eller fortæl AI’en, hvad du vil have|Oder sag der KI, was du möchtest|O dile a la IA lo que quieres|Ou dis à l’IA ce que tu veux
Something warm with fish, under # minutes|Noget varmt med fisk, under # minutter|Etwas Warmes mit Fisch, unter # Minuten|Algo caliente con pescado, en menos de # minutos|Un plat chaud avec du poisson, en moins de # minutes
Write this recipe|Skriv denne opskrift|Rezept schreiben|Escribir esta receta|Écrire cette recette
Writing a recipe…|Skriver en opskrift…|Rezept wird geschrieben…|Escribiendo una receta…|Écriture d’une recette…
Writing a recipe. This can take a minute.|Skriver en opskrift. Det kan tage et minut.|Rezept wird geschrieben. Das kann eine Minute dauern.|Escribiendo una receta. Puede tardar un minuto.|Écriture d’une recette. Cela peut prendre une minute.
That recipe broke one of your food rules, so it wasn’t used. Try again.|Opskriften brød en af dine madregler, så den blev ikke brugt. Prøv igen.|Das Rezept verstieß gegen deine Essensregeln und wurde nicht verwendet. Versuch es noch mal.|Esa receta incumplía una de tus reglas de comida, así que no se usó. Inténtalo otra vez.|Cette recette ne respectait pas tes règles alimentaires, elle n’a pas été utilisée. Réessaie.
Your own meals|Dine egne måltider|Deine eigenen Mahlzeiten|Tus propias comidas|Tes propres repas
Common in {} and nearby|Almindeligt i {} og omegn|Üblich in {} und Umgebung|Comunes en {} y alrededores|Courants : {} et pays voisins
Local dishes|Lokale retter|Regionale Gerichte|Platos locales|Plats locaux
More meals|Flere måltider|Weitere Mahlzeiten|Más comidas|Plus de repas
In your plan|I din plan|In deinem Plan|En tu plan|Dans ton plan
No match. Add it as your own meal or ask the AI for it.|Ingen match. Tilføj det som dit eget måltid, eller bed AI’en om det.|Kein Treffer. Füge es als eigene Mahlzeit hinzu oder frag die KI danach.|Sin resultados. Añádela como tu propia comida o pídesela a la IA.|Aucun résultat. Ajoute-le comme ton propre repas ou demande-le à l’IA.
No match. Add it as your own meal.|Ingen match. Tilføj det som dit eget måltid.|Kein Treffer. Füge es als eigene Mahlzeit hinzu.|Sin resultados. Añádela como tu propia comida.|Aucun résultat. Ajoute-le comme ton propre repas.
These are used when a new week is built.|De bruges, når en ny uge laves.|Sie werden für eine neue Woche verwendet.|Se usan al crear una semana nueva.|Ils servent quand une nouvelle semaine est créée.
Add the meals you already like. They’re used when a new week is built.|Tilføj de måltider, du allerede kan lide. De bruges, når en ny uge laves.|Füge Mahlzeiten hinzu, die du magst. Sie werden für eine neue Woche verwendet.|Añade las comidas que ya te gustan. Se usan al crear una semana nueva.|Ajoute les repas que tu aimes déjà. Ils servent quand une nouvelle semaine est créée.
written by AI|skrevet af AI|von der KI geschrieben|escrita por la IA|écrit par l’IA
Edit meal|Rediger måltid|Mahlzeit bearbeiten|Editar comida|Modifier le repas
Name|Navn|Name|Nombre|Nom
Meal|Måltid|Mahlzeit|Comida|Repas
Minutes to make|Minutter at lave|Minuten Zubereitung|Minutos de preparación|Minutes de préparation
Ingredients for one portion, one per line|Ingredienser til én portion, én pr. linje|Zutaten für eine Portion, eine pro Zeile|Ingredientes para una ración, uno por línea|Ingrédients pour une portion, un par ligne
How to make it, one step per line (optional)|Sådan laver du det, ét trin pr. linje (valgfrit)|Zubereitung, ein Schritt pro Zeile (optional)|Cómo se hace, un paso por línea (opcional)|Préparation, une étape par ligne (facultatif)
Nutrition for one portion|Næring i én portion|Nährwerte pro Portion|Nutrición por ración|Valeurs pour une portion
Work out nutrition for me|Beregn næringen for mig|Nährwerte berechnen|Calcular la nutrición por mí|Calculer les valeurs pour moi
Working it out…|Beregner…|Wird berechnet…|Calculando…|Calcul en cours…
Save and use on {}|Gem og brug {}|Speichern und nehmen: {}|Guardar y usar el {}|Enregistrer et utiliser : {}
Save meal|Gem måltid|Mahlzeit speichern|Guardar comida|Enregistrer le repas
Delete this meal|Slet dette måltid|Mahlzeit löschen|Eliminar esta comida|Supprimer ce repas
Meal deleted|Måltid slettet|Mahlzeit gelöscht|Comida eliminada|Repas supprimé
Meal saved.|Måltid gemt.|Mahlzeit gespeichert.|Comida guardada.|Repas enregistré.
Meal saved. Careful: this may not fit your food rules.|Måltid gemt. Pas på: det passer måske ikke til dine madregler.|Mahlzeit gespeichert. Achtung: Sie passt vielleicht nicht zu deinen Essensregeln.|Comida guardada. Cuidado: puede no encajar con tus reglas de comida.|Repas enregistré. Attention : il ne respecte peut-être pas tes règles alimentaires.
Meal saved. Check the ingredients for your allergies yourself.|Måltid gemt. Tjek selv ingredienserne for dine allergier.|Mahlzeit gespeichert. Prüfe die Zutaten selbst auf deine Allergien.|Comida guardada. Revisa tú los ingredientes por tus alergias.|Repas enregistré. Vérifie toi-même les ingrédients pour tes allergies.
Give the meal a name.|Giv måltidet et navn.|Gib der Mahlzeit einen Namen.|Ponle nombre a la comida.|Donne un nom au repas.
Add your ingredients first.|Tilføj dine ingredienser først.|Füge zuerst deine Zutaten hinzu.|Añade primero tus ingredientes.|Ajoute d’abord tes ingrédients.
Add an amount in grams to: {}|Tilføj en mængde i gram til: {}|Gib eine Menge in Gramm an für: {}|Añade la cantidad en gramos a: {}|Ajoute une quantité en grammes à : {}
I don’t know the nutrition of: {}. Fill in the numbers from the packet.|Jeg kender ikke næringen i: {}. Udfyld tallene fra pakken.|Ich kenne die Nährwerte nicht von: {}. Trage die Zahlen von der Packung ein.|No conozco la nutrición de: {}. Pon los números del paquete.|Je ne connais pas les valeurs de : {}. Reporte les chiffres du paquet.
Nothing else fits your food rules. Add your own meal.|Intet andet passer til dine madregler. Tilføj dit eget måltid.|Nichts anderes passt zu deinen Essensregeln. Füge eine eigene Mahlzeit hinzu.|Nada más encaja con tus reglas de comida. Añade tu propia comida.|Rien d’autre ne respecte tes règles alimentaires. Ajoute ton propre repas.
New week of meals|Ny uge med måltider|Neue Woche mit Mahlzeiten|Nueva semana de comidas|Nouvelle semaine de repas
This picks a new week from your own meals and dishes from your part of the world. It replaces all seven days and clears the ticks on your grocery list. Food you’ve logged stays.|Det laver en ny uge af dine egne måltider og retter fra din del af verden. Alle syv dage erstattes, og fluebenene på indkøbslisten fjernes. Mad, du har registreret, bliver.|So entsteht eine neue Woche aus deinen eigenen Mahlzeiten und Gerichten deiner Weltregion. Alle sieben Tage werden ersetzt und die Haken auf der Einkaufsliste entfernt. Eingetragenes Essen bleibt.|Esto crea una semana nueva con tus comidas y platos de tu parte del mundo. Reemplaza los siete días y desmarca la lista de la compra. Lo que ya registraste se queda.|Cela compose une nouvelle semaine avec tes repas et des plats de ta région du monde. Les sept jours sont remplacés et la liste de courses est décochée. Ce que tu as noté reste.
Make a new week|Lav en ny uge|Neue Woche erstellen|Crear una semana nueva|Créer une nouvelle semaine
New week of meals ready|Ny uge med måltider er klar|Neue Woche ist fertig|Nueva semana de comidas lista|Nouvelle semaine de repas prête
No meal plan yet|Ingen madplan endnu|Noch kein Essensplan|Aún no hay plan de comidas|Pas encore de plan de repas
Build meal plan|Lav madplan|Essensplan erstellen|Crear plan de comidas|Créer le plan de repas
Log food|Registrer mad|Essen eintragen|Registrar comida|Noter un aliment
What did you eat?|Hvad spiste du?|Was hast du gegessen?|¿Qué comiste?|Qu’as-tu mangé ?
Rice, or chicken burrito with fries|Ris, eller kyllingeburrito med fritter|Reis oder Hähnchen-Burrito mit Pommes|Arroz, o burrito de pollo con patatas|Riz, ou burrito au poulet avec des frites
Grams|Gram|Gramm|Gramos|Grammes
Photo of the meal, optional|Billede af måltidet, valgfrit|Foto der Mahlzeit, optional|Foto de la comida, opcional|Photo du repas, facultatif
Estimate with AI|Anslå med AI|Mit KI schätzen|Estimar con IA|Estimer avec l’IA
Estimating…|Anslår…|Wird geschätzt…|Estimando…|Estimation…
This is an estimate; adjust it if you know better.|Det er et skøn; ret det, hvis du ved bedre.|Das ist eine Schätzung; ändere sie, wenn du es besser weißt.|Es una estimación; ajústala si sabes más.|C’est une estimation ; corrige-la si tu sais mieux.
Add to today|Tilføj til i dag|Zu heute hinzufügen|Añadir a hoy|Ajouter à aujourd’hui
Recent|Seneste|Zuletzt|Recientes|Récents
Food removed|Mad fjernet|Essen entfernt|Comida quitada|Aliment retiré
Add a name and calories first.|Tilføj navn og kalorier først.|Gib zuerst Name und Kalorien ein.|Añade primero un nombre y las calorías.|Ajoute d’abord un nom et les calories.
Describe the food or add a photo first.|Beskriv maden, eller tilføj et billede først.|Beschreibe zuerst das Essen oder füge ein Foto hinzu.|Describe la comida o añade una foto primero.|Décris l’aliment ou ajoute d’abord une photo.
Your program|Dit program|Dein Programm|Tu programa|Ton programme
Change program|Skift program|Programm ändern|Cambiar programa|Changer de programme
Change workout|Skift træning|Training ändern|Cambiar entreno|Changer la séance
Add a workout|Tilføj en træning|Training hinzufügen|Añadir un entreno|Ajouter une séance
Add exercise|Tilføj øvelse|Übung hinzufügen|Añadir ejercicio|Ajouter un exercice
Don’t want full body?|Vil du ikke træne hele kroppen?|Kein Ganzkörpertraining?|¿No quieres cuerpo completo?|Pas envie de full body ?
Choose push, pull, legs, upper and lower, or one body part a day.|Vælg push, pull og ben, over- og underkrop eller én kropsdel om dagen.|Wähle Push, Pull, Beine, Ober- und Unterkörper oder einen Körperteil pro Tag.|Elige empuje, tirón y piernas, torso y pierna, o una parte del cuerpo al día.|Choisis push, pull, jambes, haut et bas du corps, ou une partie du corps par jour.
Choose a split|Vælg opdeling|Split wählen|Elegir rutina|Choisir un split
Muscles grow between sessions. A walk or some easy stretching is plenty.|Musklerne vokser mellem træningerne. En gåtur eller let udstrækning er rigeligt.|Muskeln wachsen zwischen den Einheiten. Ein Spaziergang oder leichtes Dehnen reicht völlig.|Los músculos crecen entre sesiones. Un paseo o estirar un poco es suficiente.|Les muscles grandissent entre les séances. Une marche ou quelques étirements suffisent.
Warm up for # minutes, then do one or two lighter sets before your first lift. Stop if you feel sharp pain, chest pain or dizziness.|Varm op i # minutter, og tag et eller to lettere sæt før dit første løft. Stop, hvis du får skarpe smerter, brystsmerter eller bliver svimmel.|Wärm dich # Minuten auf und mach ein bis zwei leichtere Sätze vor der ersten Übung. Hör auf bei stechendem Schmerz, Brustschmerz oder Schwindel.|Calienta # minutos y haz una o dos series más ligeras antes del primer ejercicio. Para si notas dolor agudo, dolor en el pecho o mareo.|Échauffe-toi # minutes, puis fais une ou deux séries légères avant le premier exercice. Arrête en cas de douleur vive, de douleur à la poitrine ou de vertige.
rest # s|pause # s|Pause # s|descanso # s|repos # s
Program type|Programtype|Programmart|Tipo de programa|Type de programme
Push, pull, legs|Push, pull, ben|Push, Pull, Beine|Empuje, tirón, piernas|Push, pull, jambes
Upper and lower body|Over- og underkrop|Ober- und Unterkörper|Torso y pierna|Haut et bas du corps
One body part a day|Én kropsdel om dagen|Ein Körperteil pro Tag|Una parte del cuerpo al día|Une partie du corps par jour
Full body|Hele kroppen|Ganzkörper|Cuerpo completo|Full body
Each session trains one kind of movement. A good all-round choice.|Hver træning fokuserer på én slags bevægelse. Et godt valg til de fleste.|Jede Einheit trainiert eine Bewegungsart. Eine gute Wahl für die meisten.|Cada sesión trabaja un tipo de movimiento. Una buena opción general.|Chaque séance travaille un type de mouvement. Un bon choix polyvalent.
Alternates top half and bottom half.|Skifter mellem overkrop og underkrop.|Wechselt zwischen Ober- und Unterkörper.|Alterna la parte de arriba y la de abajo.|Alterne le haut et le bas du corps.
Chest day, back day, leg day and so on.|Brystdag, rygdag, bendag og så videre.|Brusttag, Rückentag, Beintag und so weiter.|Día de pecho, de espalda, de piernas, etc.|Jour pectoraux, jour dos, jour jambes, etc.
Everything in each session.|Alt i hver træning.|Alles in jeder Einheit.|Todo en cada sesión.|Tout à chaque séance.
Days a week|Dage om ugen|Tage pro Woche|Días por semana|Jours par semaine
Use this program|Brug dette program|Dieses Programm nehmen|Usar este programa|Choisir ce programme
This replaces all seven days, including any edits. Your logged workouts stay.|Det erstatter alle syv dage, også dine ændringer. Dine registrerede træninger bliver.|Das ersetzt alle sieben Tage samt deiner Änderungen. Eingetragene Trainings bleiben.|Reemplaza los siete días, incluidos tus cambios. Tus entrenos registrados se quedan.|Cela remplace les sept jours, y compris tes modifications. Tes séances enregistrées restent.
Or tell the AI what program you want|Eller fortæl AI’en, hvilket program du vil have|Oder sag der KI, welches Programm du willst|O dile a la IA qué programa quieres|Ou dis à l’IA quel programme tu veux
# days, focus on arms and chest, no squats, # minutes each|# dage, fokus på arme og bryst, ingen squats, # minutter hver|# Tage, Fokus auf Arme und Brust, keine Kniebeugen, je # Minuten|# días, centrado en brazos y pecho, sin sentadillas, # minutos cada uno|# jours, accent sur les bras et les pectoraux, sans squats, # minutes chacun
Write my program|Skriv mit program|Programm schreiben|Escribir mi programa|Écrire mon programme
Writing…|Skriver…|Wird geschrieben…|Escribiendo…|Écriture…
Writing your program. This usually takes a minute or two.|Skriver dit program. Det tager som regel et minut eller to.|Dein Programm wird geschrieben. Das dauert meist ein bis zwei Minuten.|Escribiendo tu programa. Suele tardar uno o dos minutos.|Écriture de ton programme. Cela prend en général une minute ou deux.
Your new program is ready|Dit nye program er klar|Dein neues Programm ist fertig|Tu nuevo programa está listo|Ton nouveau programme est prêt
New program ready|Nyt program klar|Neues Programm fertig|Nuevo programa listo|Nouveau programme prêt
{} has a new workout|{} har en ny træning|{} hat ein neues Training|{} tiene un entreno nuevo|{} : nouvelle séance
{} is a rest day|{} er hviledag|{} ist Ruhetag|{} es día de descanso|{} : jour de repos
{} is now a rest day|{} er nu hviledag|{} ist jetzt Ruhetag|{} ahora es día de descanso|{} : maintenant jour de repos
{} workout updated|Træning opdateret: {}|Training aktualisiert: {}|Entreno actualizado: {}|Séance mise à jour : {}
Moved to {}|Flyttet til {}|Verschoben auf {}|Movido al {}|Déplacé : {}
Write what you want first.|Skriv først, hvad du vil have.|Schreib zuerst, was du möchtest.|Escribe primero lo que quieres.|Écris d’abord ce que tu veux.
No program yet|Intet program endnu|Noch kein Programm|Aún no hay programa|Pas encore de programme
Build program|Lav program|Programm erstellen|Crear programa|Créer le programme
Workout name|Navn på træning|Name des Trainings|Nombre del entreno|Nom de la séance
Rename|Omdøb|Umbenennen|Renombrar|Renommer
Workout renamed|Træning omdøbt|Training umbenannt|Entreno renombrado|Séance renommée
Save to my workouts|Gem i mine træninger|In meinen Trainings speichern|Guardar en mis entrenos|Ajouter à mes séances
{} saved to my workouts|{} gemt i mine træninger|{} in deinen Trainings gespeichert|{} guardado en mis entrenos|{} ajouté à mes séances
My workouts|Mine træninger|Meine Trainings|Mis entrenos|Mes séances
Move to another day|Flyt til en anden dag|Auf anderen Tag verschieben|Mover a otro día|Déplacer à un autre jour
Move {}|Flyt {}|{} verschieben|Mover {}|Déplacer {}
Pick a day. If it already has a workout, the two swap.|Vælg en dag. Har den allerede en træning, bytter de plads.|Wähle einen Tag. Hat er schon ein Training, werden beide getauscht.|Elige un día. Si ya tiene un entreno, se intercambian.|Choisis un jour. S’il a déjà une séance, les deux s’échangent.
Make it a rest day|Gør det til hviledag|Zum Ruhetag machen|Hacerlo día de descanso|En faire un jour de repos
Tell the AI what you want|Fortæl AI’en, hvad du vil have|Sag der KI, was du möchtest|Dile a la IA lo que quieres|Dis à l’IA ce que tu veux
Back and biceps, # minutes, dumbbells only|Ryg og biceps, # minutter, kun håndvægte|Rücken und Bizeps, # Minuten, nur Kurzhanteln|Espalda y bíceps, # minutos, solo mancuernas|Dos et biceps, # minutes, haltères seulement
Write this workout|Skriv denne træning|Training schreiben|Escribir este entreno|Écrire cette séance
Ready-made workouts|Færdige træninger|Fertige Trainings|Entrenos listos|Séances toutes prêtes
Empty workout|Tom træning|Leeres Training|Entreno vacío|Séance vide
Add your own exercises|Tilføj dine egne øvelser|Eigene Übungen hinzufügen|Añade tus propios ejercicios|Ajoute tes propres exercices
My workout|Min træning|Mein Training|Mi entreno|Ma séance
Search by exercise or muscle|Søg efter øvelse eller muskel|Nach Übung oder Muskel suchen|Buscar por ejercicio o músculo|Chercher un exercice ou un muscle
Biceps, chest, squat|Biceps, bryst, squat|Bizeps, Brust, Kniebeuge|Bíceps, pecho, sentadilla|Biceps, pectoraux, squat
Sets, reps and order|Sæt, gentagelser og rækkefølge|Sätze, Wiederholungen und Reihenfolge|Series, repeticiones y orden|Séries, répétitions et ordre
Remove exercise|Fjern øvelse|Übung entfernen|Quitar ejercicio|Retirer l’exercice
Exercise removed|Øvelse fjernet|Übung entfernt|Ejercicio quitado|Exercice retiré
Exercise saved|Øvelse gemt|Übung gespeichert|Ejercicio guardado|Exercice enregistré
Use my own exercise|Brug min egen øvelse|Eigene Übung nehmen|Usar mi propio ejercicio|Utiliser mon propre exercice
Add my own exercise|Tilføj min egen øvelse|Eigene Übung hinzufügen|Añadir mi propio ejercicio|Ajouter mon propre exercice
Your own exercises|Dine egne øvelser|Deine eigenen Übungen|Tus propios ejercicios|Tes propres exercices
Muscles (optional)|Muskler (valgfrit)|Muskeln (optional)|Músculos (opcional)|Muscles (facultatif)
Reps|Gentagelser|Wdh.|Reps|Reps
Reps or time|Gentagelser eller tid|Wdh. oder Zeit|Reps o tiempo|Reps ou temps
Rest, s|Pause, s|Pause, s|Descanso, s|Repos, s
Trains the same thing|Træner det samme|Trainiert dasselbe|Entrena lo mismo|Travaille la même chose
Other exercises|Andre øvelser|Andere Übungen|Otros ejercicios|Autres exercices
Exercises|Øvelser|Übungen|Ejercicios|Exercices
No match. Add it as your own exercise above.|Ingen match. Tilføj den som din egen øvelse ovenfor.|Kein Treffer. Füge sie oben als eigene Übung hinzu.|Sin resultados. Añádelo arriba como tu propio ejercicio.|Aucun résultat. Ajoute-le ci-dessus comme ton propre exercice.
Loads an area you’re going easy on|Belaster et område, du vil skåne|Belastet einen Bereich, den du schonst|Carga una zona que quieres cuidar|Sollicite une zone que tu ménages
Swap for|Byt til|Tauschen gegen|Cambiar por|Remplacer par
Move up|Flyt op|Nach oben|Subir|Monter
Give the exercise a name.|Giv øvelsen et navn.|Gib der Übung einen Namen.|Ponle nombre al ejercicio.|Donne un nom à l’exercice.
Add an exercise first.|Tilføj en øvelse først.|Füge zuerst eine Übung hinzu.|Añade primero un ejercicio.|Ajoute d’abord un exercice.
Started #. Tick each set to start the rest timer.|Startet #. Kryds hvert sæt af for at starte pausen.|Gestartet #. Hake jeden Satz ab, um die Pause zu starten.|Empezaste a las #. Marca cada serie para iniciar el descanso.|Commencée à #. Coche chaque série pour lancer le repos.
Started {}. Tick each set to start the rest timer.|Startet {}. Kryds hvert sæt af for at starte pausen.|Gestartet {}. Hake jeden Satz ab, um die Pause zu starten.|Empezaste a las {}. Marca cada serie para iniciar el descanso.|Commencée à {}. Coche chaque série pour lancer le repos.
Discard|Kassér|Verwerfen|Descartar|Abandonner
Finish workout|Afslut træning|Training beenden|Terminar entreno|Terminer la séance
Finish workout?|Afslut træning?|Training beenden?|¿Terminar entreno?|Terminer la séance ?
Some sets aren’t ticked. Only ticked sets are saved.|Nogle sæt er ikke krydset af. Kun afkrydsede sæt gemmes.|Einige Sätze sind nicht abgehakt. Nur abgehakte werden gespeichert.|Hay series sin marcar. Solo se guardan las marcadas.|Certaines séries ne sont pas cochées. Seules les séries cochées sont enregistrées.
Finish anyway|Afslut alligevel|Trotzdem beenden|Terminar igualmente|Terminer quand même
Keep going|Fortsæt|Weitermachen|Seguir|Continuer
First time: pick a weight you could lift # or # more times than asked.|Første gang: vælg en vægt, du kunne løfte # eller # gange mere end planlagt.|Erstes Mal: Nimm ein Gewicht, das du # oder # Mal öfter schaffen würdest.|Primera vez: elige un peso que podrías levantar # o # veces más de lo pedido.|Première fois : prends un poids que tu pourrais soulever # ou # fois de plus.
Last time: {}. Aim for one more rep.|Sidst: {}. Gå efter én gentagelse mere.|Letztes Mal: {}. Versuch eine Wiederholung mehr.|La última vez: {}. Intenta una repetición más.|La dernière fois : {}. Vise une répétition de plus.
Last time: {}. You hit the top of the range, so try # kg more.|Sidst: {}. Du nåede toppen, så prøv # kg mere.|Letztes Mal: {}. Du hast das Maximum erreicht, nimm # kg mehr.|La última vez: {}. Llegaste al máximo, prueba # kg más.|La dernière fois : {}. Tu as atteint le haut de la fourchette, essaie # kg de plus.
Last time: {}. You hit the top of the range, so try # lb more.|Sidst: {}. Du nåede toppen, så prøv # lb mere.|Letztes Mal: {}. Du hast das Maximum erreicht, nimm # lb mehr.|La última vez: {}. Llegaste al máximo, prueba # lb más.|La dernière fois : {}. Tu as atteint le haut de la fourchette, essaie # lb de plus.
Last time: {}. You hit the top of the range, so slow it down or pick a harder version.|Sidst: {}. Du nåede toppen, så gør det langsommere, eller vælg en sværere udgave.|Letztes Mal: {}. Du hast das Maximum erreicht, mach es langsamer oder wähle eine schwerere Variante.|La última vez: {}. Llegaste al máximo, hazlo más lento o elige una versión más difícil.|La dernière fois : {}. Tu as atteint le haut de la fourchette, ralentis ou choisis une version plus dure.
Last time: {}|Sidst: {}|Letztes Mal: {}|La última vez: {}|La dernière fois : {}
Minutes|Minutter|Minuten|Minutos|Minutes
Seconds|Sekunder|Sekunden|Segundos|Secondes
Add set|Tilføj sæt|Satz hinzufügen|Añadir serie|Ajouter une série
Remove set|Fjern sæt|Satz entfernen|Quitar serie|Retirer une série
Set removed|Sæt fjernet|Satz entfernt|Serie quitada|Série retirée
Set # done|Sæt # klaret|Satz # fertig|Serie # hecha|Série # faite
{} set # weight|{}, sæt #, vægt|{}, Satz #, Gewicht|{}, serie #, peso|{}, série #, poids
{} set # reps|{}, sæt #, gentagelser|{}, Satz #, Wiederholungen|{}, serie #, repeticiones|{}, série #, répétitions
{} set # time|{}, sæt #, tid|{}, Satz #, Zeit|{}, serie #, tiempo|{}, série #, temps
Skip|Spring over|Überspringen|Saltar|Passer
Rest over. Next set.|Pausen er slut. Næste sæt.|Pause vorbei. Nächster Satz.|Se acabó el descanso. Siguiente serie.|Repos terminé. Série suivante.
Tick at least one set first, or discard the workout.|Kryds mindst ét sæt af først, eller kassér træningen.|Hake zuerst mindestens einen Satz ab oder verwirf das Training.|Marca al menos una serie, o descarta el entreno.|Coche d’abord au moins une série, ou abandonne la séance.
Workout discarded|Træning kasseret|Training verworfen|Entreno descartado|Séance abandonnée
Workout saved.|Træning gemt.|Training gespeichert.|Entreno guardado.|Séance enregistrée.
Workout saved. New best: {}|Træning gemt. Ny rekord: {}|Training gespeichert. Neue Bestleistung: {}|Entreno guardado. Nuevo récord: {}|Séance enregistrée. Nouveau record : {}
New best: {}|Ny rekord: {}|Neue Bestleistung: {}|Nuevo récord: {}|Nouveau record : {}
Workout deleted|Træning slettet|Training gelöscht|Entreno eliminado|Séance supprimée
Delete workout|Slet træning|Training löschen|Eliminar entreno|Supprimer la séance
Delete activity|Slet aktivitet|Aktivität löschen|Eliminar actividad|Supprimer l’activité
Log an activity|Registrer aktivitet|Aktivität eintragen|Registrar actividad|Noter une activité
Activity saved|Aktivitet gemt|Aktivität gespeichert|Actividad guardada|Activité enregistrée
Save activity|Gem aktivitet|Aktivität speichern|Guardar actividad|Enregistrer l’activité
Type|Type|Art|Tipo|Type
Day|Dag|Tag|Día|Jour
Run|Løb|Laufen|Carrera|Course
Ride|Cykling|Radfahren|Bici|Vélo
Walk|Gåtur|Spaziergang|Caminata|Marche
Swim|Svømning|Schwimmen|Natación|Natation
Sport|Sport|Sport|Deporte|Sport
Activity|Aktivitet|Aktivität|Actividad|Activité
Distance, {} (optional)|Distance, {} (valgfrit)|Distanz, {} (optional)|Distancia, {} (opcional)|Distance, {} (facultatif)
Title|Titel|Titel|Título|Titre
Title (optional)|Titel (valgfrit)|Titel (optional)|Título (opcional)|Titre (facultatif)
Morning run|Morgenløb|Morgenlauf|Carrera matutina|Course du matin
How did it go?|Hvordan gik det?|Wie lief es?|¿Qué tal fue?|Comment ça s’est passé ?
Enter the minutes first.|Skriv minutterne først.|Gib zuerst die Minuten ein.|Escribe primero los minutos.|Saisis d’abord les minutes.
Check the distance.|Tjek distancen.|Prüfe die Distanz.|Revisa la distancia.|Vérifie la distance.
This week|Denne uge|Diese Woche|Esta semana|Cette semaine
time|tid|Zeit|tiempo|temps
workouts|træninger|Trainings|entrenos|séances
lifted|løftet|gehoben|levantado|soulevé
distance|distance|Distanz|distancia|distance
pace|tempo|Tempo|ritmo|allure
speed|fart|Tempo|velocidad|vitesse
Time|Tid|Zeit|Tiempo|Temps
Lifted|Løftet|Gehoben|Levantado|Soulevé
Distance|Distance|Distanz|Distancia|Distance
Pace|Tempo|Tempo|Ritmo|Allure
Speed|Fart|Tempo|Velocidad|Vitesse
#h #m|#t #m|# Std. # Min.|# h # min|# h # min
Active time, last # weeks|Aktiv tid, sidste # uger|Aktive Zeit, letzte # Wochen|Tiempo activo, últimas # semanas|Temps d’activité, # dernières semaines
Minutes trained per week|Minutter trænet pr. uge|Trainingsminuten pro Woche|Minutos entrenados por semana|Minutes d’entraînement par semaine
Activities|Aktiviteter|Aktivitäten|Actividades|Activités
Finish a workout or log a run and it shows up here.|Afslut en træning, eller registrer et løb, så dukker det op her.|Beende ein Training oder trage einen Lauf ein, dann erscheint es hier.|Termina un entreno o registra una carrera y aparecerá aquí.|Termine une séance ou note une course et elle apparaîtra ici.
Show more|Vis flere|Mehr anzeigen|Ver más|Voir plus
# sets|# sæt|# Sätze|# series|# séries
# set|# sæt|# Satz|# serie|# série
Previous month|Forrige måned|Voriger Monat|Mes anterior|Mois précédent
Next month|Næste måned|Nächster Monat|Mes siguiente|Mois suivant
Trained|Trænet|Trainiert|Entrenado|Entraîné
# or more goals done|# eller flere mål klaret|# oder mehr Ziele geschafft|# o más objetivos cumplidos|# objectifs atteints ou plus
Log your weight on the Today tab and the trend shows here.|Registrer din vægt under I dag, så vises udviklingen her.|Trage dein Gewicht unter Heute ein, dann siehst du hier den Verlauf.|Registra tu peso en la pestaña Hoy y aquí verás la tendencia.|Note ton poids dans l’onglet Aujourd’hui et la tendance s’affichera ici.
{} logged. One more entry on another day draws your trend.|{} registreret. Én registrering mere på en anden dag viser udviklingen.|{} eingetragen. Ein weiterer Eintrag an einem anderen Tag zeigt den Verlauf.|{} registrado. Con otro registro otro día verás la tendencia.|{} noté. Une autre saisie un autre jour dessinera la tendance.
Food, last # days|Mad, sidste # dage|Essen, letzte # Tage|Comida, últimos # días|Alimentation, # derniers jours
avg kcal|kcal i snit|kcal im Schnitt|kcal de media|kcal en moyenne
avg protein|protein i snit|Eiweiß im Schnitt|proteína media|protéines en moyenne
days logged|dage registreret|Tage eingetragen|días registrados|jours notés
Strength|Styrke|Kraft|Fuerza|Force
Exercise|Øvelse|Übung|Ejercicio|Exercice
Estimated one-rep max. Best set: {} × # on {}.|Anslået maks. for én gentagelse. Bedste sæt: {} × #, {}.|Geschätztes Einer-Maximum. Bester Satz: {} × #, {}.|Máximo estimado a una repetición. Mejor serie: {} × #, {}.|Maximum estimé sur une répétition. Meilleure série : {} × #, {}.
Finish a workout with weights and your lifts are charted here.|Afslut en træning med vægte, så vises dine løft her.|Beende ein Training mit Gewichten, dann siehst du hier deine Werte.|Termina un entreno con pesas y aquí verás tus marcas.|Termine une séance avec des poids et tes charges s’afficheront ici.
Clear chat|Ryd chat|Chat leeren|Borrar chat|Effacer la discussion
Chat cleared|Chat ryddet|Chat geleert|Chat borrado|Discussion effacée
AI coach. It sees your plan and logs, and can change workouts, meals and your food log. It can be wrong and isn’t medical advice.|AI-coach. Den ser din plan og dine registreringer og kan ændre træning, måltider og din madlog. Den kan tage fejl og er ikke lægelig rådgivning.|KI-Coach. Er sieht deinen Plan und deine Einträge und kann Trainings, Mahlzeiten und dein Essensprotokoll ändern. Er kann sich irren und ersetzt keinen ärztlichen Rat.|Coach con IA. Ve tu plan y tus registros, y puede cambiar entrenos, comidas y tu registro de comida. Puede equivocarse y no es consejo médico.|Coach IA. Il voit ton plan et tes données, et peut changer séances, repas et journal alimentaire. Il peut se tromper et ne remplace pas un avis médical.
The coach needs Claude, which isn’t available in this view. Open the page on claude.ai while signed in. Everything else still works.|Coachen kræver Claude, som ikke er tilgængelig her. Åbn siden på claude.ai, mens du er logget ind. Alt andet virker stadig.|Der Coach braucht Claude, das hier nicht verfügbar ist. Öffne die Seite angemeldet auf claude.ai. Alles andere funktioniert weiter.|El coach necesita Claude, que no está disponible aquí. Abre la página en claude.ai con tu sesión iniciada. Todo lo demás funciona.|Le coach a besoin de Claude, indisponible ici. Ouvre la page sur claude.ai en étant connecté. Tout le reste fonctionne.
What should I focus on this week?|Hvad skal jeg fokusere på i denne uge?|Worauf soll ich mich diese Woche konzentrieren?|¿En qué me centro esta semana?|Sur quoi me concentrer cette semaine ?
Make tomorrow’s dinner something quick with chicken|Lav aftensmaden i morgen om til noget hurtigt med kylling|Mach das Abendessen morgen zu etwas Schnellem mit Hähnchen|Pon para la cena de mañana algo rápido con pollo|Mets un plat rapide au poulet pour le dîner de demain
My shoulder is sore. Adjust my next workout|Min skulder er øm. Tilpas min næste træning|Meine Schulter tut weh. Passe mein nächstes Training an|Me molesta el hombro. Ajusta mi próximo entreno|J’ai mal à l’épaule. Adapte ma prochaine séance
I only have # minutes today. Shorten my workout|Jeg har kun # minutter i dag. Gør min træning kortere|Ich habe heute nur # Minuten. Kürze mein Training|Hoy solo tengo # minutos. Acorta mi entreno|Je n’ai que # minutes aujourd’hui. Raccourcis ma séance
Ask about training or food|Spørg om træning eller mad|Frag nach Training oder Essen|Pregunta sobre entreno o comida|Pose une question sur l’entraînement ou les repas
Message the coach|Skriv til coachen|Nachricht an den Coach|Mensaje al coach|Message au coach
Send|Send|Senden|Enviar|Envoyer
Stop|Stop|Stopp|Parar|Arrêter
Thinking…|Tænker…|Denkt nach…|Pensando…|Réflexion…
{} (undone)|{} (fortrudt)|{} (rückgängig gemacht)|{} (deshecho)|{} (annulé)
Logged {}, # kcal|Registreret: {}, # kcal|Eingetragen: {}, # kcal|Registrado: {}, # kcal|Noté : {}, # kcal
Claude is busy or you’ve hit your usage limit. Try again in a bit.|Claude har travlt, eller du har nået din grænse. Prøv igen om lidt.|Claude ist ausgelastet oder dein Limit ist erreicht. Versuch es gleich noch mal.|Claude está ocupado o llegaste a tu límite de uso. Inténtalo en un rato.|Claude est occupé ou tu as atteint ta limite. Réessaie dans un moment.
Sign in to Claude again to use the coach.|Log ind på Claude igen for at bruge coachen.|Melde dich wieder bei Claude an, um den Coach zu nutzen.|Inicia sesión de nuevo en Claude para usar el coach.|Reconnecte-toi à Claude pour utiliser le coach.
The coach can’t help with that one. Try asking differently.|Det kan coachen ikke hjælpe med. Prøv at spørge på en anden måde.|Dabei kann der Coach nicht helfen. Frag anders.|El coach no puede ayudar con eso. Pregúntalo de otra forma.|Le coach ne peut pas aider pour ça. Formule autrement.
That photo couldn’t be read. Try a JPEG or PNG.|Billedet kunne ikke læses. Prøv en JPEG eller PNG.|Das Foto konnte nicht gelesen werden. Versuch JPEG oder PNG.|No se pudo leer la foto. Prueba con JPEG o PNG.|Photo illisible. Essaie un JPEG ou un PNG.
The answer came back garbled. Try again.|Svaret kunne ikke læses. Prøv igen.|Die Antwort war unlesbar. Versuch es noch mal.|La respuesta llegó ilegible. Inténtalo otra vez.|La réponse était illisible. Réessaie.
Claude isn’t allowed on this page, so AI features are off. Reload to be asked again.|Claude har ikke lov på denne side, så AI-funktioner er slået fra. Genindlæs for at blive spurgt igen.|Claude ist auf dieser Seite nicht erlaubt, daher sind KI-Funktionen aus. Lade neu, um wieder gefragt zu werden.|Claude no tiene permiso en esta página, así que la IA está desactivada. Recarga para que se te pregunte otra vez.|Claude n’est pas autorisé sur cette page, l’IA est donc désactivée. Recharge pour qu’on te redemande.
The coach couldn’t answer. Try again.|Coachen kunne ikke svare. Prøv igen.|Der Coach konnte nicht antworten. Versuch es noch mal.|El coach no pudo responder. Inténtalo otra vez.|Le coach n’a pas pu répondre. Réessaie.
Build your training and meal plan|Lav din trænings- og madplan|Erstelle deinen Trainings- und Essensplan|Crea tu plan de entreno y comidas|Crée ton plan d’entraînement et de repas
Answer a few questions and get a weekly workout program, a week of meals and a grocery list that match.|Svar på et par spørgsmål, og få et ugeprogram, en uges måltider og en indkøbsliste, der passer sammen.|Beantworte ein paar Fragen und erhalte ein Wochenprogramm, Mahlzeiten für eine Woche und die passende Einkaufsliste.|Responde unas preguntas y recibe un programa semanal, una semana de comidas y la lista de la compra a juego.|Réponds à quelques questions et reçois un programme, une semaine de repas et la liste de courses assortie.
Your account storage isn’t reachable, so answers will be saved in this browser only.|Dit kontolager kan ikke nås, så svarene gemmes kun i denne browser.|Dein Kontospeicher ist nicht erreichbar, daher wird nur in diesem Browser gespeichert.|No se puede acceder a tu cuenta, así que las respuestas se guardarán solo en este navegador.|Le stockage de ton compte est inaccessible, tes réponses ne seront enregistrées que dans ce navigateur.
About you|Om dig|Über dich|Sobre ti|À propos de toi
Units|Enheder|Einheiten|Unidades|Unités
Kilograms and centimeters|Kilo og centimeter|Kilogramm und Zentimeter|Kilogramos y centímetros|Kilogrammes et centimètres
Pounds, feet and inches|Pund, fod og tommer|Pfund, Fuß und Zoll|Libras, pies y pulgadas|Livres, pieds et pouces
Age|Alder|Alter|Edad|Âge
Sex|Køn|Geschlecht|Sexo|Sexe
Choose|Vælg|Auswählen|Elige|Choisir
Male|Mand|Männlich|Hombre|Homme
Female|Kvinde|Weiblich|Mujer|Femme
Prefer not to say|Vil ikke oplyse|Keine Angabe|Prefiero no decirlo|Je préfère ne pas le dire
Weight, {}|Vægt, {}|Gewicht, {}|Peso, {}|Poids, {}
Height, {}|Højde, {}|Größe, {}|Altura, {}|Taille, {}
Inches|Tommer|Zoll|Pulgadas|Pouces
Goal|Mål|Ziel|Objetivo|Objectif
Build muscle|Opbyg muskler|Muskeln aufbauen|Ganar músculo|Prendre du muscle
Lose fat|Tab fedt|Fett verlieren|Perder grasa|Perdre du gras
Stay fit and healthy|Hold dig i form og sund|Fit und gesund bleiben|Mantenerme en forma|Rester en forme
Typical day, including training|En typisk dag, inklusive træning|Typischer Tag, mit Training|Un día normal, con entreno|Journée type, entraînement compris
Mostly sitting, little exercise|Sidder mest, lidt motion|Meist sitzend, wenig Bewegung|Casi siempre sentado, poco ejercicio|Surtout assis, peu d’exercice
Mostly sitting, training # to # times a week|Sidder mest, træner # til # gange om ugen|Meist sitzend, #- bis #-mal Training pro Woche|Casi siempre sentado, entreno de # a # veces por semana|Surtout assis, # à # séances par semaine
On my feet, or training most days|Meget på benene, eller træner de fleste dage|Viel auf den Beinen oder fast täglich Training|De pie, o entreno casi todos los días|Souvent debout, ou entraînement presque tous les jours
Physical job and regular training|Fysisk arbejde og regelmæssig træning|Körperliche Arbeit und regelmäßiges Training|Trabajo físico y entreno regular|Travail physique et entraînement régulier
Pregnant or breastfeeding|Gravid eller ammer|Schwanger oder stillend|Embarazo o lactancia|Enceinte ou allaitante
Training|Træning|Training|Entreno|Entraînement
Experience|Erfaring|Erfahrung|Experiencia|Expérience
New to lifting|Ny til styrketræning|Neu beim Krafttraining|Empiezo con las pesas|Débutant en musculation
# months or more|# måneder eller mere|# Monate oder mehr|# meses o más|# mois ou plus
# years or more|# år eller mere|# Jahre oder mehr|# años o más|# ans ou plus
Equipment|Udstyr|Ausrüstung|Equipo|Matériel
Full gym|Fuldt fitnesscenter|Komplettes Studio|Gimnasio completo|Salle complète
Dumbbells at home|Håndvægte derhjemme|Kurzhanteln zu Hause|Mancuernas en casa|Haltères à la maison
No equipment|Intet udstyr|Keine Ausrüstung|Sin equipo|Aucun matériel
Go easy on|Skån|Schonen|Cuidar|À ménager
Knees|Knæ|Knie|Rodillas|Genoux
Lower back|Lænd|Unterer Rücken|Zona lumbar|Bas du dos
Food|Mad|Essen|Comida|Alimentation
Country, so meals match the food where you live|Land, så måltiderne passer til maden, hvor du bor|Land, damit die Mahlzeiten zu deinem Wohnort passen|País, para que las comidas encajen con donde vives|Pays, pour des repas adaptés à l’endroit où tu vis
Diet|Kost|Ernährung|Dieta|Régime
Everything|Alt|Alles|De todo|Tout
Halal|Halal|Halal|Halal|Halal
Pescatarian|Pescetar|Pescetarisch|Pescetariano|Pescétarien
Vegetarian|Vegetar|Vegetarisch|Vegetariano|Végétarien
Vegan|Veganer|Vegan|Vegano|Végétalien
Allergies or intolerances|Allergier eller intolerancer|Allergien oder Unverträglichkeiten|Alergias o intolerancias|Allergies ou intolérances
Dairy|Mælkeprodukter|Milchprodukte|Lácteos|Produits laitiers
Gluten|Gluten|Gluten|Gluten|Gluten
Nuts and peanuts|Nødder og jordnødder|Nüsse und Erdnüsse|Frutos secos y cacahuetes|Fruits à coque et arachides
Egg|Æg|Ei|Huevo|Œuf
Fish and shellfish|Fisk og skaldyr|Fisch und Meeresfrüchte|Pescado y marisco|Poisson et fruits de mer
Soy|Soja|Soja|Soja|Soja
Sesame|Sesam|Sesam|Sésamo|Sésame
Foods to avoid, separated by commas|Mad du vil undgå, adskilt af komma|Lebensmittel meiden, mit Komma getrennt|Alimentos a evitar, separados por comas|Aliments à éviter, séparés par des virgules
avocado, beef|avocado, oksekød|Avocado, Rindfleisch|aguacate, ternera|avocat, bœuf
These are general estimates, not medical advice. If you have a health condition, an injury or a history of disordered eating, talk to a doctor first.|Det er generelle skøn, ikke lægelig rådgivning. Har du en sygdom, en skade eller tidligere haft en spiseforstyrrelse, så tal med en læge først.|Das sind allgemeine Schätzungen, kein ärztlicher Rat. Bei einer Erkrankung, Verletzung oder früheren Essstörung sprich zuerst mit einem Arzt.|Son estimaciones generales, no consejo médico. Si tienes una enfermedad, una lesión o has tenido un trastorno alimentario, habla antes con un médico.|Ce sont des estimations générales, pas un avis médical. En cas de maladie, de blessure ou d’antécédents de troubles alimentaires, parle d’abord à un médecin.
Build my plan|Lav min plan|Meinen Plan erstellen|Crear mi plan|Créer mon plan
Save and rebuild my plan|Gem og lav min plan forfra|Speichern und Plan neu erstellen|Guardar y rehacer mi plan|Enregistrer et refaire mon plan
Save without changing my plan|Gem uden at ændre min plan|Speichern, ohne den Plan zu ändern|Guardar sin cambiar mi plan|Enregistrer sans changer mon plan
Delete all my data|Slet alle mine data|Alle meine Daten löschen|Eliminar todos mis datos|Supprimer toutes mes données
This erases your plan, logs and chat for good.|Det sletter din plan, dine registreringer og din chat for altid.|Das löscht Plan, Einträge und Chat endgültig.|Esto borra tu plan, registros y chat para siempre.|Cela efface définitivement ton plan, tes données et la discussion.
Yes, delete everything|Ja, slet alt|Ja, alles löschen|Sí, eliminar todo|Oui, tout supprimer
Everything was deleted|Alt er slettet|Alles wurde gelöscht|Se eliminó todo|Tout a été supprimé
Profile saved|Profil gemt|Profil gespeichert|Perfil guardado|Profil enregistré
Your plan is ready|Din plan er klar|Dein Plan ist fertig|Tu plan está listo|Ton plan est prêt
Choose your country so the meals fit.|Vælg dit land, så måltiderne passer.|Wähle dein Land, damit die Mahlzeiten passen.|Elige tu país para que las comidas encajen.|Choisis ton pays pour des repas adaptés.
Choose an option for sex. It changes the calorie estimate.|Vælg køn. Det påvirker kalorieskønnet.|Wähle ein Geschlecht. Es beeinflusst die Kalorienschätzung.|Elige una opción en sexo. Cambia la estimación de calorías.|Choisis une option pour le sexe. Cela change l’estimation des calories.
Plates is for people aged # and over.|Plates er for personer på # år og derover.|Plates ist für Personen ab # Jahren.|Plates es para personas de # años o más.|Plates s’adresse aux personnes de # ans et plus.
Check your age.|Tjek din alder.|Prüfe dein Alter.|Revisa tu edad.|Vérifie ton âge.
Check your weight.|Tjek din vægt.|Prüfe dein Gewicht.|Revisa tu peso.|Vérifie ton poids.
Check your height.|Tjek din højde.|Prüfe deine Größe.|Revisa tu altura.|Vérifie ta taille.
Couldn’t save. Check your connection.|Kunne ikke gemme. Tjek din forbindelse.|Speichern fehlgeschlagen. Prüfe deine Verbindung.|No se pudo guardar. Revisa tu conexión.|Échec de l’enregistrement. Vérifie ta connexion.
This browser is blocking storage, so changes will be lost when you close the page.|Browseren blokerer lagring, så ændringer går tabt, når du lukker siden.|Dieser Browser blockiert den Speicher, Änderungen gehen beim Schließen verloren.|Este navegador bloquea el almacenamiento, así que los cambios se perderán al cerrar.|Ce navigateur bloque le stockage, les changements seront perdus à la fermeture.
AI recipes need Claude, which isn’t available here.|AI-opskrifter kræver Claude, som ikke er tilgængelig her.|KI-Rezepte brauchen Claude, das hier nicht verfügbar ist.|Las recetas con IA necesitan Claude, que no está disponible aquí.|Les recettes IA ont besoin de Claude, indisponible ici.
Translating…|Oversætter…|Wird übersetzt…|Traduciendo…|Traduction…
Part # of #. You can keep using the app.|Del # af #. Du kan bruge appen imens.|Teil # von #. Du kannst die App weiter nutzen.|Parte # de #. Puedes seguir usando la app.|Partie # sur #. Tu peux continuer à utiliser l’appli.
Some text is still in English|Noget tekst er stadig på engelsk|Manche Texte sind noch auf Englisch|Parte del texto sigue en inglés|Une partie du texte est encore en anglais
The AI can translate the rest, such as recipes and exercises. It takes a few minutes, once.|AI’en kan oversætte resten, fx opskrifter og øvelser. Det tager et par minutter, kun én gang.|Die KI kann den Rest übersetzen, etwa Rezepte und Übungen. Das dauert einmalig ein paar Minuten.|La IA puede traducir el resto, como recetas y ejercicios. Tarda unos minutos, una sola vez.|L’IA peut traduire le reste, comme les recettes et les exercices. Cela prend quelques minutes, une seule fois.
Translate the rest|Oversæt resten|Rest übersetzen|Traducir el resto|Traduire le reste
The languages at the top are built in. The AI translates the others the first time you choose them.|English, Dansk, Deutsch, Español og Français er indbygget. AI’en oversætter de andre, første gang du vælger dem.|English, Dansk, Deutsch, Español und Français sind eingebaut. Die anderen übersetzt die KI, wenn du sie zum ersten Mal wählst.|English, Dansk, Deutsch, Español y Français vienen incluidos. La IA traduce los demás la primera vez que los eliges.|English, Dansk, Deutsch, Español et Français sont intégrés. L’IA traduit les autres la première fois que tu les choisis.
Languages that need the AI aren’t available in this view.|Sprog, der kræver AI, er ikke tilgængelige her.|Sprachen, die die KI brauchen, sind hier nicht verfügbar.|Los idiomas que necesitan la IA no están disponibles aquí.|Les langues qui ont besoin de l’IA ne sont pas disponibles ici.
Everything is translated|Alt er oversat|Alles ist übersetzt|Todo está traducido|Tout est traduit
Your progress is saved, so you can carry on later.|Det oversatte er gemt, så du kan fortsætte senere.|Der Stand ist gespeichert, du kannst später weitermachen.|Lo traducido se guardó, puedes seguir más tarde.|Ce qui est traduit est enregistré, tu peux continuer plus tard.
Push|Push|Push|Empuje|Push
Pull|Pull|Pull|Tirón|Pull
Legs|Ben|Beine|Piernas|Jambes
Upper body|Overkrop|Oberkörper|Torso|Haut du corps
Lower body|Underkrop|Unterkörper|Pierna|Bas du corps
Chest|Bryst|Brust|Pecho|Pectoraux
Back|Ryg|Rücken|Espalda|Dos
Shoulders|Skuldre|Schultern|Hombros|Épaules
Arms|Arme|Arme|Brazos|Bras
Chest and triceps|Bryst og triceps|Brust und Trizeps|Pecho y tríceps|Pectoraux et triceps
Back and biceps|Ryg og biceps|Rücken und Bizeps|Espalda y bíceps|Dos et biceps
Legs and shoulders|Ben og skuldre|Beine und Schultern|Piernas y hombros|Jambes et épaules
Glutes and hamstrings|Baller og baglår|Gesäß und Beinbeuger|Glúteos e isquios|Fessiers et ischios
Core and cardio|Core og kondition|Core und Cardio|Core y cardio|Gainage et cardio
Full body A|Hele kroppen A|Ganzkörper A|Cuerpo completo A|Full body A
Full body B|Hele kroppen B|Ganzkörper B|Cuerpo completo B|Full body B
Full body C|Hele kroppen C|Ganzkörper C|Cuerpo completo C|Full body C
Quads|Forlår|Oberschenkel|Cuádriceps|Quadriceps
Hamstrings|Baglår|Beinbeuger|Isquios|Ischios
Glutes|Baller|Gesäß|Glúteos|Fessiers
Calves|Lægge|Waden|Gemelos|Mollets
Triceps|Triceps|Trizeps|Tríceps|Triceps
Biceps|Biceps|Bizeps|Bíceps|Biceps
Lats|Brede rygmuskel|Latissimus|Dorsales|Grand dorsal
Core|Core|Core|Core|Gainage
Abs|Mavemuskler|Bauch|Abdominales|Abdos
Obliques|Skrå mavemuskler|Schräge Bauchmuskeln|Oblicuos|Obliques
Upper back|Øvre ryg|Oberer Rücken|Espalda alta|Haut du dos
Upper chest|Øvre bryst|Obere Brust|Pecho superior|Haut des pectoraux
Side shoulders|Sideskuldre|Seitliche Schultern|Hombro lateral|Épaules latérales
Rear shoulders|Bagskuldre|Hintere Schultern|Hombro posterior|Arrière d’épaules
Lower abs|Nedre mave|Unterer Bauch|Abdomen inferior|Bas des abdos
Heart and lungs|Hjerte og lunger|Herz und Lunge|Corazón y pulmones|Cœur et poumons
Other|Andet|Andere|Otros|Autre`.split('\n').map(l=>l.split('|'));
