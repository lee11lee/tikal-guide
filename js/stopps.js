// Inhalte aller Stopps. id passt zu den Orten in karte.js. text wird vorgelesen (Absätze = Sprechpausen).
// "weg" gilt für die vollständige Runde, für andere Touren berechnet tour.js den Hinweis.
// Nach Textänderungen gilt die gespeicherte Tondatei als veraltet und kann neu geladen werden.
export const STOPPS = [
{ id: 'ceiba', ort: 'tikal', titel: 'Die Ceiba', unter: 'Weltenbaum und Auftakt',
  text: `Hola und willkommen in Tikal! Oder besser: in Yax Mutul, so hieß die Stadt wahrscheinlich, als hier noch Könige das Sagen hatten.

Bevor wir zu den Pyramiden gehen, begrüß bitte erst mal diesen Baum. Ja, wirklich. Das ist eine Ceiba, der Nationalbaum von Guatemala, und für die Maya war sie so etwas wie der Aufzug des Universums. Unten die Wurzeln, da wohnen die Toten. In der Mitte der Stamm, da stehst du. Oben die Krone, da geht es zu den Göttern. Merk dir das, denn die Pyramiden funktionieren gleich ganz ähnlich: unten ein toter König, oben ein Tempel.

Und jetzt stell dir vor, der Wald ist weg. Komplett. Wo du gerade Vögel hörst, war vor 1300 Jahren eine Großstadt. Kinder, Hunde, Rauch, Marktgeschrei. Zehntausende Menschen, vielleicht sogar hunderttausend. Und keiner von ihnen hatte einen Fluss vor der Tür. Es gibt hier nämlich keinen. Eine ganze Metropole lebte von Regenwasser. Das ging erstaunlich lange gut, und am Ende ging es ziemlich schief. Aber dazu später.

Ein Tipp noch für unterwegs: Wenn du einen Hügel siehst, dann ist das fast nie ein Hügel. Tikal ist flach. Unter fast jeder Beule im Wald steckt ein Haus, ein Palast oder eine Pyramide, die noch niemand ausgegraben hat.

Also, Wasserflasche griffbereit? Dann los. Vor dir liegen Kriege, Königsgräber, ein Mann, der nachts mit geladenem Gewehr in einem Palast schlief, und zwei Mülltonnen, die in Star Wars mitgespielt haben.`,
  achten: ['Pflanzen, die auf den Ästen wachsen: Bromelien und andere Aufsitzer', 'Den hohen, geraden Stamm und die breite Krone', 'Hügel links und rechts vom Weg: meist verschüttete Gebäude'],
  weg: 'Nimm an der Gabelung den Weg nach rechts (Norden) und biege dann links auf den Pfad zu Komplex Q.' },
{ id: 'q', ort: 'tikal', titel: 'Komplex Q', unter: 'Zwillingspyramiden, 771 n. Chr.',
  text: `Kennst du Leute, die für jeden runden Geburtstag ein neues Haus bauen? Willkommen bei den Königen von Tikal.

Alle zwanzig Jahre, ganz genau alle 7200 Tage, ging im Maya-Kalender ein Zeitabschnitt zu Ende, ein K'atun. Das musste gefeiert werden. Und statt die alte Festanlage nochmal abzustauben, baute man in der späten Zeit jedes Mal eine komplett neue. Du stehst in der größten davon, fertig im Jahr 771, für König Yax Nuun Ahiin den Zweiten.

Der Aufbau ist wie ein Bühnenbild. Im Osten eine Pyramide für den Sonnenaufgang, im Westen eine für den Sonnenuntergang. Beide haben Treppen auf allen vier Seiten und oben keinen Tempel, nur eine freie Fläche. Im Süden steht ein Haus mit neun Türen, das passt zur Unterwelt. Und im Norden, am Platz des Himmels, wer steht da wohl? Richtig, der König persönlich. In aller Bescheidenheit.

Vor der Pyramide siehst du eine Reihe glatter Steine, jeder mit einem runden Altar davor. Keine Schrift, kein Bild, nichts. Vielleicht waren sie bemalt. Vielleicht war auch das Budget alle, wir wissen es nicht.

Geh unbedingt in den kleinen Hof im Norden, durch den Eingang mit dem spitzen Gewölbe. Dort steht Stele 22, das offizielle Festtagsporträt des Königs. Er streut gerade etwas mit der Hand, Weihrauch vielleicht oder Tropfen des eigenen Bluts. Aber schau auf sein Gesicht. Es fehlt. Jemand hat es schon in alter Zeit herausgeschlagen, ganz gezielt. Irgendwer konnte diesen Mann offenbar überhaupt nicht leiden.`,
  achten: ['Treppen auf allen vier Seiten der Ostpyramide', 'Die Reihe glatter Stelen mit runden Altären', 'Stele 22 im Hof auf der Nordseite: das zerstörte Gesicht des Königs', 'Die Westpyramide gegenüber: noch überwachsen'],
  weg: 'Geh nach Westen weiter, an der überwachsenen Westpyramide vorbei. Komplex R liegt gleich dahinter.' },
{ id: 'r', ort: 'tikal', titel: 'Komplex R', unter: 'Das nächste K’atun, 790 n. Chr.',
  text: `Neunzehn Jahre und ein paar Monate später, gleich nebenan: dieselbe Party, neue Location. Das ist Komplex R, eingeweiht im Jahr 790.

Du siehst zwei Hügel mit Bäumen drauf und fragst dich vielleicht, wo hier die Pyramiden sind. Du schaust sie gerade an. So sah fast ganz Tikal aus, bevor die Archäologen kamen. Vergleich das mal mit der aufgeräumten Pyramide von vorhin. Der Dschungel braucht nur ein paar Jahrhunderte, dann ist aus dem Festplatz ein Waldspaziergang geworden.

Dass man das so lässt, ist übrigens keine Faulheit. Unter Erde und Wurzeln sind die Mauern besser geschützt als in Sonne und Regen. Tikal hebt sich noch etwas für später auf.

Zeit für einen kleinen Partytrick. Du lernst jetzt in dreißig Sekunden Maya-Zahlen. Ein Punkt ist eins. Ein Balken ist fünf. Eine Muschel ist null. Fertig, das war's. Zwei Punkte über einem Balken? Sieben. Drei Balken und zwei Punkte? Siebzehn. Die Maya rechneten mit der Null, als man in Europa noch lange nichts davon wissen wollte. Wenn du heute vor einem beschriebenen Stein stehst, such nach Balken und Punkten, nick wissend und murmle eine Zahl. Das macht Eindruck.

Traurig ist nur eins: Die Leute, die hier feierten, ahnten nicht, dass es fast das letzte Mal war. Keine achtzig Jahre später stellte in Tikal niemand mehr ein Denkmal auf. Der Kalender lief weiter. Nur kam keiner mehr zur Feier.`,
  achten: ['Zwei bewachsene Hügel: die beiden Pyramiden', 'Wurzeln, die Mauern auseinanderdrücken', 'Balken und Punkte auf Stelen: Balken = 5, Punkt = 1'],
  weg: 'Weiter nach Westen bis zum breiten Damm, dann links (Süden) die Calzada Maler hinunter. Sie führt direkt hinter Tempel I.' },
{ id: 'plaza', ort: 'tikal', titel: 'Gran Plaza', unter: 'Das Herz der Stadt',
  text: `So, jetzt darfst du kurz den Mund offen stehen lassen. Das machen hier alle.

Geh in die Mitte und dreh dich einmal langsam im Kreis. Im Osten steht Tempel Eins, der Schmale, Steile. Gegenüber Tempel Zwei, etwas breiter und gemütlicher. Im Norden die Akropolis, da liegen die toten Könige. Im Süden der Palast, da wohnten die lebenden. Die königliche Familie hatte es also nicht weit, in keine Richtung.

Und jetzt mal Farbe. Vergiss das Gras und die grauen Steine. Der ganze Platz war weiß verputzt und hat in der Sonne geblendet. Die Tempel waren bemalt, wahrscheinlich viel in Rot. Oben auf der Treppe steht ein Mann mit einem meterhohen Kopfschmuck aus grünen Quetzalfedern. Unten Tausende Menschen, Trommeln, Muschelhörner, und überall der süße Rauch von Copal. Das war kein stiller, weiser Ort im Dschungel. Das war Stadion, Kathedrale und Regierungsviertel in einem.

Die Steinplatten in Reihen vor der Akropolis sind die Schlagzeilen von damals: Der und der wurde König, der und der hat gewonnen. Auf Stele 11 steht das letzte bekannte Datum der Stadt, das Jahr 869. Danach kommt nichts mehr. Kein Abschiedsbrief, keine Erklärung. Einfach Stille.

Ganz still ist es trotzdem nicht. Siehst du irgendwo eine Feuerstelle? Maya aus Guatemala halten hier bis heute Zeremonien ab. Wenn du eine erwischst, bleib respektvoll am Rand und lass das Handy unten, außer natürlich für mich.

Und wenn dich ein Nasenbär anbettelt: hart bleiben. Der ist besser genährt als wir beide.`,
  achten: ['Die Reihen aus Stelen und Altären vor der Nordtreppe', 'Feuerstellen heutiger Zeremonien', 'Den schmalen Ballspielplatz direkt südlich von Tempel I'],
  weg: 'Die nächsten Stopps liegen alle am Platz. Geh zur Ostseite vor die Treppe von Tempel I.' },
{ id: 't1', ort: 'tikal', titel: 'Tempel I', unter: 'Tempel des Großen Jaguars, um 734',
  text: `Das ist er, der Superstar. Tempel Eins, der Tempel des Großen Jaguars, rund 47 Meter hoch. Und dahinter steckt eine Geschichte wie aus einem Sportfilm.

Im Jahr 562 wird Tikal vernichtend geschlagen. Danach hört man von der Stadt fast nichts mehr, über hundert Jahre lang. Abgestiegen. Und dann kommt 682 ein Mann auf den Thron, dessen Name schon alles sagt: Jasaw Chan K'awiil. Im August 695 besiegt er den großen Erzfeind Calakmul. Tikal ist zurück, und wie.

Als er um 734 stirbt, bekommt er diese Pyramide als Grabstein. Nur wusste das lange keiner. Ab 1959 graben Archäologen Tunnel hinein. Sie finden Feuersteinsplitter, und wo Splitter sind, ist oft ein Grab. Oft. Diesmal nicht. Sie graben 1960 weiter, sie graben 1961 weiter, am Ende sind es mehr als hundert Meter Tunnel. Dann, im Mai 1962, endlich ein Spalt neben einer großen Steinplatte. Sie lassen ein Maßband hinunter. Es geht tiefer und tiefer und stößt auf nichts. Ein Hohlraum!

Und jetzt halt dich fest: Die Saison ist vorbei. Alle müssen nach Hause. Sie machen den Tunnel zu und warten ein halbes Jahr. Der Chef schrieb später, man sei nur widerwillig und extrem neugierig abgereist. Das glaube ich sofort.

Im November ist es so weit. Unten liegt der König auf seinem Podest, um den Hals eine Kette aus 114 Jadeperlen, fast vier Kilo schwer. Dazu rund neunzig verzierte Knochen. Auf einigen paddeln Götter und Tiere im Kanu durch die Unterwelt. Eine der Figuren nannten die Forscher einfach den struppigen Hund.`,
  achten: ['Neun Stufen vom Boden bis zum Tempel', 'Umrisse der sitzenden Figur auf dem Dachkamm (am besten bei Seitenlicht)', 'Die Schnittzeichnung in der App: Das Grab liegt unter dem Platzniveau'],
  weg: 'Geh quer über den Platz zu Tempel II gegenüber.' },
{ id: 't2', ort: 'tikal', titel: 'Tempel II', unter: 'Tempel der Masken, um 700',
  text: `Dreh dich mal so, dass du beide Tempel gleichzeitig siehst. Sie schauen sich an. Seit 1300 Jahren. Und das ist vermutlich genau so gemeint.

Drüben liegt König Jasaw Chan K'awiil. Und dieser Tempel hier war wohl für seine Frau. Sie hieß Kalajuun Une' Mo', das bedeutet ungefähr Frau Zwölf Papageienfedern. Auf einem geschnitzten Balken über der Tür war eine vornehme Dame abgebildet, wahrscheinlich sie. Eine Liebesgeschichte aus sehr vielen Tonnen Kalkstein. Ganz ohne Haken ist sie leider nicht: Ihr Grab hat man hier nie gefunden. Wo Frau Zwölf Papageienfedern liegt, ist bis heute offen.

Der Tempel ist mit 38 Metern niedriger als der gegenüber, hat dafür breitere Schultern. Den Spitznamen Tempel der Masken hat er von großen Gesichtern neben der Treppe. Such nach runden Formen, die mal Augen waren. Etwas Fantasie hilft.

Und jetzt denk kurz an die Baustelle. Keine Metallwerkzeuge. Keine Lasttiere. Kein Karren, obwohl die Maya das Rad kannten, zumindest an kleinen Figuren. Jeder einzelne Stein hier wurde mit Stein behauen und auf dem Rücken eines Menschen getragen. Wenn dir also gerade warm ist, denk an den Kollegen, der das hier zum vierzigsten Mal am Tag hochgelaufen ist.

Auf der Rückseite gibt es eine Holztreppe zu einer Plattform. Im Herbst 2026 war sie wegen Arbeiten gesperrt und sollte Ende Oktober wieder aufmachen. Wenn sie offen ist: rauf mit dir! Von oben hast du genau den Blick auf Tempel Eins, den alle auf ihren Fotos haben. Und den Frau Zwölf Papageienfedern vermutlich nie hatte.`,
  achten: ['Verwitterte Masken neben der Treppe', 'Drei breite Stufen statt neun wie gegenüber', 'Holztreppe auf der Rückseite: nur wenn sie offen ist'],
  weg: 'Geh zur Nordseite des Platzes, zu den Stelenreihen.' },
{ id: 'nord', ort: 'tikal', titel: 'Nordakropolis', unter: 'Friedhof der Könige, ab 350 v. Chr.',
  text: `Wenn Tikal ein Krimi wäre, dann wäre das hier der Tatort.

Im Januar 378 marschiert ein Fremder in die Stadt. Er heißt Siyaj K'ak', das bedeutet: aus Feuer geboren. Für einen ersten Auftritt kein schlechter Name. Er hat Verbindungen nach Teotihuacan, einer Riesenstadt in Mexiko, über tausend Kilometer entfernt. Und am selben Tag, so steht es in den Inschriften, geht der König von Tikal ins Wasser. So schrieben die Maya, wenn jemand stirbt. Am selben Tag! Zufall? Forscher diskutieren das seit Jahrzehnten, aber sagen wir so: Vor Gericht sähe es nicht gut aus.

Wenig später sitzt ein neuer König auf dem Thron, wohl noch ein Junge: Yax Nuun Ahiin, auf Deutsch ungefähr Erstes Krokodil. Er liegt hier vorne unter Tempel 34. Mit ins Grab bekam er neun geopferte Menschen und, passend zum Namen, ein Krokodil. Ohne Kopf. Fragen dazu bitte an die Unterwelt.

Über tausend Jahre lang wurden an dieser Stelle Könige begraben. Abgerissen hat man dabei wenig, man hat einfach drübergebaut. Tempel über Tempel über Tempel, wie eine russische Puppe aus Stein.

Das Beste daran siehst du unter den Schutzdächern. Dort schaut dich ein riesiges Gesicht mit einer Nase an, die man nicht vergisst. Die Maske war jahrhundertelang im Bauch eines jüngeren Tempels eingemauert, deshalb ist sie noch so gut erhalten. Der Tempel darüber war 33 Meter hoch. Die Ausgräber haben ihn 1965 Stein für Stein abgetragen, um hineinzuschauen. Heute würde man dafür vermutlich selbst geopfert.`,
  achten: ['Große Stuckmasken unter Schutzdächern', 'Mauern verschiedener Bauphasen, die ineinanderstecken', 'Stelen: Balken und Punkte der Datumsangaben'],
  weg: 'Geh zurück über den Platz zur Südseite. Dort führt eine Treppe in die Zentralakropolis.' },
{ id: 'zentral', ort: 'tikal', titel: 'Zentralakropolis', unter: 'Der Königspalast',
  text: `Willkommen im Palast. Sechs Innenhöfe, Dutzende Gebäude, Treppen, Ecken, Sackgassen. Jeder König hat noch etwas angebaut, und keiner hat nach dem Gesamtplan gefragt. Wenn du dich hier verläufst, machst du alles richtig.

Schau in einen der Räume und nach oben. Die Maya hatten keinen echten Bogen. Sie schoben die Steine von beiden Seiten immer ein Stück weiter nach innen, bis sie sich fast trafen, dann ein Deckel drauf. Hält seit über tausend Jahren, aber breit wird so ein Zimmer nie. Königliches Wohnen hieß also: ein sehr langer, sehr dunkler Flur mit Steinbank.

Und dann ist da Teobert Maler. Forscher, Fotograf, Einzelgänger. 1895 kommt er nach Tikal, zerstreitet sich mit seinen Helfern, schickt sie weg und zieht allein in den zweistöckigen Palast hier. Vor der Tür macht er jede Nacht ein großes Feuer, manchmal verrammelt er den Eingang mit Holz. Neben ihm liegt das geladene Gewehr. Denn draußen, schreibt er, brüllten die ganze Nacht die Jaguare. Und seine Stimmung dabei? Vollkommene Seelenruhe, behauptet er. Seine Führer hielten die Ruinen für verzaubert, weil um Mitternacht die Ahnen zurückkehren. Maler fand das eher unterhaltsam.

Er war nicht der Einzige, der sich hier die Zeit vertrieb. In den Putz der Räume haben die Maya selbst überall Bilder geritzt: Figuren, Tempel, Tiere, wildes Gekritzel übereinander. Graffiti gab es also schon, als hier noch der König wohnte. Bitte nichts dazuschreiben.

Hinter dem Palast fällt das Gelände steil ab, dort war ein Wasserbecken. Forscher haben den Schlamm untersucht: Quecksilber vom roten Farbstoff und giftige Algen. Ausgerechnet das Wasser neben dem Palast war am Ende ungenießbar.`,
  achten: ['Kraggewölbe: Die Steine rücken nach oben hin zusammen', 'Steinbänke in den Räumen', 'Alte Holzbalken über den Türen', 'Steile, rutschige Stufen: langsam gehen'],
  weg: 'Zurück zum Platz und an Tempel II vorbei nach Westen. Nach etwa 200 Metern steht Tempel III rechts vom Weg im Wald.' },
{ id: 't3', ort: 'tikal', titel: 'Tempel III', unter: 'Tempel des Jaguarpriesters, um 810',
  text: `Kopf in den Nacken. Da oben, zwischen den Bäumen, steht Tempel Drei, 55 Meter hoch. Unten ist er noch voller Erde und Wurzeln, nur der Kopf schaut heraus. So ähnlich sah Tikal aus, als 1848 die erste offizielle Expedition hier durch das Gestrüpp stolperte.

Das ist die letzte große Pyramide der Stadt, etwa aus dem Jahr 810. Gebaut hat sie wohl ein König, von dem wir kaum mehr wissen als seinen Spitznamen: Dunkle Sonne. Ganz ehrlich, einen besseren Namen für den letzten großen König vor dem Untergang hätte sich kein Drehbuchautor getraut. Oben im Tempel gibt es noch einen geschnitzten Balken. Darauf ist eine auffallend runde Figur im Jaguarfell. Der Stadt ging langsam die Luft aus, dem Herrn auf dem Balken offenbar nicht das Essen.

Und warum ging Tikal unter? Ein einzelner Bösewicht fehlt leider. Stell es dir eher vor wie eine Pechsträhne, die nicht aufhört. Es regnet zu wenig, jahrelang, immer wieder. Der Wald ist abgeholzt, die Böden sind müde. Die Nachbarstädte führen Krieg. Und dann das Imageproblem: Der König hatte versprochen, mit den Göttern über den Regen zu reden. Wenn das zehnmal nicht klappt, hört irgendwann keiner mehr zu.

Die Leute packten zusammen und gingen, nicht alle auf einmal, eher Familie für Familie. Aber bitte erzähl niemandem, die Maya seien verschwunden. Millionen Menschen sprechen heute Maya-Sprachen. Vielleicht hat dir heute schon jemand von ihnen einen guten Morgen gewünscht. Verschwunden sind nur die Könige.`,
  achten: ['Den Dachkamm hoch über den Baumkronen', 'Stele und Altar am Fuß der Pyramide', 'Kurz danach am Weg: der Palast der Fledermäuse mit erhaltenen Räumen'],
  weg: 'Folge der Calzada Tozzer nach Westen, am Palast der Fledermäuse vorbei bis Komplex N.' },
{ id: 'n', ort: 'tikal', titel: 'Komplex N', unter: 'Stele 16 und Altar 5, 711 n. Chr.',
  text: `Hier wird es kurz gruselig, aber auf die gute Art.

Such den großen runden Stein, Altar Fünf. Zwei vornehme Herren knien sich gegenüber. Zwischen ihnen liegt ein Häufchen Knochen, ordentlich gestapelt, und obendrauf ein Schädel. Und die beiden schauen nicht etwa entsetzt. Es ist ein offizieller Termin.

Der Text am Rand erzählt von einer adeligen Frau. Sie war schon Jahre tot, als man ihr Grab öffnete und ihre Knochen herausholte, wahrscheinlich, um sie an einem anderen Ort neu zu bestatten. Einer der beiden Männer ist wohl König Jasaw Chan K'awiil. Der andere kam vielleicht aus einer Stadt, die eigentlich zum Feind gehörte. Wenn das stimmt, dann ist das hier eine Art Friedensgipfel. Worüber redet man da? Vielleicht über die gemeinsame Verwandtschaft. Jedenfalls hatten sie sie gleich mitgebracht.

Auf Stele 16 daneben siehst du denselben König in Festtagskleidung, mit so viel Federn auf dem Kopf, dass man sich fragt, wie er durch Türen kam. Gefeiert wurde das Jahr 711, mit zwei Pyramiden links und rechts, heute wieder grüne Hügel. Ob du das Original oder eine Kopie vor dir hast, sagt dir das Schild.

Falls gerade etwas durch den Wald brüllt wie ein Dinosaurier mit schlechter Laune: Keine Panik. Das ist ein Brüllaffe. Er wiegt ungefähr so viel wie ein kleiner Hund und frisst hauptsächlich Blätter. Er will dir nur mitteilen, dass das sein Baum ist. Gefährlich ist nur eines. Stell dich nie direkt darunter. Die haben Humor.`,
  achten: ['Stele 16: der König mit großem Federschmuck', 'Altar 5: zwei kniende Männer, dazwischen Knochen und Schädel', 'Brüllaffen und Klammeraffen in den Kronen'],
  weg: 'Weiter nach Westen, der Weg steigt leicht an. Am Fuß von Tempel IV beginnt die Holztreppe.' },
{ id: 't4', ort: 'tikal', titel: 'Tempel IV', unter: 'Höchster Bau der Stadt, um 741',
  text: `Hier ist er, der Größte. Tempel Vier, 65 bis 70 Meter hoch, je nachdem, wer misst. Von unten sieht man das gar nicht, weil der Sockel noch im Wald steckt. Glaub mir, deine Beine werden es merken.

Gebaut hat ihn um 741 der Sohn des Königs aus Tempel Eins. Der Vater hatte die Stadt gerettet, der Sohn wollte wohl zeigen, dass er auch was kann. Und wie gewinnt man gegen einen berühmten Vater? Man baut höher.

Also Treppe rauf, langsam, Hand ans Geländer, bei Nässe besonders vorsichtig. Oben hinsetzen, durchatmen, nach Osten schauen. Über dem grünen Meer ragen die Spitzen der anderen Tempel heraus.

Kommt dir das bekannt vor? 1977, Krieg der Sterne. Der Millennium Falke fliegt über einen Dschungel mit Pyramiden, die geheime Basis der Rebellen. Das ist hier. Das Filmteam bestand aus einer Handvoll Leuten mit wenig Geld. Der Wachturm, auf dem im Film ein Rebell steht, waren zwei Mülltonnen, das Stück zu 28 Dollar, auf einer Stange, hoch über dem Abgrund. Und wer muss da rauf? Die Wahl fiel auf den Modellbauer Lorne Peterson, angeblich weil er noch keine Kinder hatte. Sein Hightech-Scanner war ein Belichtungsmesser mit Klebeband. Du siehst also, ein paar Tempel, zwei Mülltonnen, fertig ist die Galaxis.

Und noch etwas zum Staunen. 2018 haben Forscher den Wald aus der Luft mit Lasern durchleuchtet. Darunter lagen im Norden des Petén über 60.000 unbekannte Bauten. Alles, was du von hier aus für Wald hältst, ist in Wahrheit eine zugedeckte Landschaft voller Städte.`,
  achten: ['Von oben: die Tempelspitzen, siehe Skizze', 'Tukane und Papageien auf Augenhöhe, vor allem morgens und abends', 'Oben gilt: hinter Absperrungen bleiben und am Rand aufpassen'],
  weg: 'Geh unten nach Süden. Der Pfad führt an alten Kalköfen vorbei nach Mundo Perdido, etwa 500 Meter.' },
{ id: 'mundo', ort: 'tikal', titel: 'Mundo Perdido', unter: 'Die verlorene Welt, ab 600 v. Chr.',
  text: `Mundo Perdido, die verlorene Welt. Den Namen haben sich die Archäologen bei Sherlock-Holmes-Erfinder Arthur Conan Doyle geliehen. In seinem Roman leben auf einem Hochplateau noch Dinosaurier. Hier gibt es nur Truthähne, aber die sind blaugrün, tragen orange Warzen im Gesicht und benehmen sich, als gehöre ihnen der Laden. Der Pfauentruthahn weicht dir nicht aus. Du weichst ihm aus.

Du bist jetzt in einer der ältesten Ecken der Stadt. Als hier gebaut wurde, um 600 vor Christus, war von Tempel Eins noch über tausend Jahre lang keine Rede. Die große Pyramide wurde fünfmal größer gemacht, immer über die alte drüber. Los ging es mit nicht mal drei Metern. Am Ende waren es rund 31.

Und das Ganze ist eine Uhr. Stell dir vor, du stehst morgens auf der Pyramide und schaust nach Osten, auf die lange Plattform mit den drei Tempelchen. Geht die Sonne in der Mitte auf, ist Tagundnachtgleiche. Ganz links Sommersonnenwende, ganz rechts Wintersonnenwende. Ein Kalender, so groß wie ein Fußballplatz. Den kann man wenigstens nicht verlegen.

Such auch den Tempel 5C-49 mit den gerahmten Feldern an den Stufen. Dieser Stil kommt aus Teotihuacan in Mexiko, von dort, wo auch der Fremde mit dem feurigen Namen seine Verbindungen hatte. Als die Archäologen anfingen, war der Tempel übrigens bewohnt. Von einem Jaguar. Ich nehme an, man hat sich höflich geeinigt.

Die Pyramide darf man meist besteigen. Oben ist es oft ruhiger als auf Tempel Vier. Hinunter gilt: lieber peinlich langsam als schnell berühmt.`,
  achten: ['Reste großer Masken neben den Treppen', 'Tempel 5C-49: schräge Fläche, darüber gerahmtes Feld', 'Die lange Ostplattform, über der die Sonne aufging', 'Agutis und Nasenbären auf der Wiese'],
  weg: 'Geh nach Osten aus der Anlage hinaus und dann rechts (Süden) auf die Plaza de los Siete Templos.' },
{ id: 'sieben', ort: 'tikal', titel: 'Platz der sieben Tempel', unter: 'Und ein dreifacher Ballspielplatz',
  text: `Sieben kleine Tempel in einer Reihe, wie eine Reihenhaussiedlung für Götter. Warum genau sieben? Weiß keiner. Manchmal ist das die ehrlichste Antwort, die Archäologie zu bieten hat.

Spannender ist, was auf der Nordseite liegt: drei Ballspielplätze direkt nebeneinander. Das gibt es sonst kaum irgendwo. Also willkommen im Sportzentrum von Tikal.

Die Regeln, soweit wir sie kennen: Der Ball ist aus Vollgummi und wiegt mehrere Kilo. Du darfst ihn nicht mit der Hand nehmen und nicht mit dem Fuß. Du spielst mit der Hüfte. Genau. Ein Medizinball kommt angeflogen, und du wirfst dich mit dem Becken dagegen. Die Spieler trugen dicke Schutzgürtel, und trotzdem hatten sie am nächsten Tag vermutlich Farben an sich, die nicht im Wappen vorkamen.

Dazu gibt es eine großartige Geschichte aus dem Popol Vuh, dem Buch der K'iche'-Maya. Zwei Brüder spielen so laut Ball, dass sich die Herren der Unterwelt beschweren. Die klassischen Nachbarn von unten. Sie laden die beiden zu einem Spiel ein, Auswärtsspiel, Unterwelt, unfairer Schiedsrichter. Einem der Brüder wird dabei der Kopf abgerissen und als Ball verwendet. Der andere schnitzt ihm Ersatz aus einem Kürbis und tauscht die Köpfe mitten im Spiel zurück. Am Ende besiegen sie den Tod selbst und werden Sonne und Mond.

Und wurden nun die Verlierer geopfert? Menschenopfer gab es, vor allem bei Kriegsgefangenen. Aber dass nach jedem Spiel Köpfe rollten, ist ein Märchen für Touristen. Meistens war es wohl wie heute: viel Lärm, Wetten, und hinterher war der Schiedsrichter schuld.`,
  achten: ['Sieben kleine Tempel in einer Reihe im Osten', 'Im Norden: die niedrigen Mauern der drei Ballspielplätze', 'Schatten und Ruhe für eine Trinkpause'],
  weg: 'Verlasse den Platz im Süden und geh nach Osten. Nach etwa 300 Metern stehst du an Tempel V.' },
{ id: 't5', ort: 'tikal', titel: 'Tempel V', unter: 'Zweithöchster Bau, 7. Jahrhundert',
  text: `Tempel Fünf, 57 Meter, Platz zwei der höchsten Bauten. Und für viele der schönste. Er hat nur ein kleines Problem, und das findest du ganz oben.

Schau dir diese Treppe an. Zwanzig Meter breit, rund neunzig Stufen, eine Fassade wie ein Wolkenkratzer. Und jetzt rate, wie groß der Raum da oben ist, für den man das alles gebaut hat. Neunzig Zentimeter tief. Das ist kein Tempel, das ist ein Besenschrank mit der besten Aussicht der Welt. Es ging also nicht darum, was drin ist. Es ging um den Auftritt.

Achte auf die Ecken. Bei allen anderen großen Tempeln hier sind sie scharf, bei diesem sind sie rund. Tempel Fünf ist gewissermaßen der Einzige mit weichen Kanten.

Und er ist ein kleiner Skandal. Er entstand wohl schon um 600 oder 650. Das ist genau die Zeit, in der Tikal nach der großen Niederlage angeblich am Boden lag. Hundert Jahre Funkstille, keine Denkmäler, keine Inschriften. Und währenddessen baut jemand mal eben eine der höchsten Pyramiden der Maya-Welt? Entweder war Tikal gar nicht so besiegt. Oder jemand hatte strengstes Schreibverbot, aber niemand hatte etwas von Bauen gesagt. Für wen der Tempel gedacht war, wissen wir bis heute nicht.

Auf dem Foto siehst du links noch die berüchtigte Holzleiter. Früher durfte man da hinauf, fast senkrecht, und es gibt Reisende, die oben saßen und ernsthaft überlegt haben, einfach dort zu wohnen. Sie ist geschlossen. Gut für deine Knie. Und der beste Blick auf diesen Tempel ist sowieso genau hier unten.`,
  achten: ['Die abgerundeten Ecken', 'Den Dachkamm, über 12 Meter hoch', 'Den winzigen Tempelraum im Vergleich zur ganzen Fassade'],
  weg: 'Geh an der Pyramide vorbei nach Süden und dann links (Osten) auf den Waldpfad zu Gruppe G, etwa 500 Meter.' },
{ id: 'g', ort: 'tikal', titel: 'Gruppe G', unter: 'Palast der Rillen und Abschied',
  text: `Hierher kommen die wenigsten, und das ist schade. Gruppe G war kein Tempel, sondern ein richtig schickes Wohnhaus. 29 Räume allein im Erdgeschoss, die Wände mit senkrechten Rillen verziert, deshalb heißt er Palast der Rillen. Hier wohnten Leute mit Geld und Beziehungen, aber vermutlich ohne Krone. Tikals obere Zehntausend, sozusagen.

Als Teobert Maler 1895 nach drei Tagen Fußmarsch in Tikal ankam, schlugen seine Leute genau in dieser Gegend ihr Lager auf. Und eine Straße, die hier vorbeiführt, heißt nach Modesto Méndez. Er gilt als offizieller Entdecker von 1848. Dabei war Ambrosio Tut schon Tage vor ihm da, denn er hatte den Weg erkundet. Und Tut wusste von den Ruinen, weil die Leute aus der Gegend längst davon erzählten. Entdeckt wird eben oft das, was andere nie verloren hatten.

Noch viel später fand man am Ende dieser Straße einen kompletten Tempel, Nummer Sechs. Das war erst 1951. Ein paar Soldaten stießen im Wald darauf und erzählten es Antonio Ortiz, der es weitermeldete. Derselbe Ortiz baute später das Hotel Jungle Lodge hier am Park. Der Tempel ist gut einen Kilometer weg und gehört nicht zu dieser Runde. Wenn du hinwillst, frag vorher das Personal und geh nicht allein.

Erinnerst du dich an die Ceiba vom Anfang? Wurzeln bei den Toten, Krone bei den Göttern. Du hast heute beides besucht und bist trotzdem wieder hier unten gelandet. Das haben nicht alle Könige geschafft.

Ich sage: Hut ab, Schuhe aus, sobald es geht, und ein kaltes Gallo hast du dir verdient. Danke fürs Mitgehen!`,
  achten: ['Senkrechte Rillen in den Außenwänden', 'Alte Ritzzeichnungen im Putz', 'Rechtzeitig umkehren: Der Rückweg dauert etwa 20 bis 25 Minuten'],
  weg: 'Zurück über die Kreuzung mit der Calzada Méndez, dann den Pfad nach Nordosten bis zur Hauptstraße und rechts zum Eingang, etwa 1,1 km.' },
{ id: 'yc', ort: 'yaxha', titel: 'Plaza C', unter: 'Die erste Pyramide und ihr Kalender',
  text: `Willkommen in Yaxhá! Das bedeutet blaugrünes Wasser, und zwar seit weit über tausend Jahren. Bei fast allen Maya-Städten haben sich Forscher die Namen ausgedacht. Yaxhá heißt einfach immer noch Yaxhá.

Falls du aus Tikal kommst: Merkst du was? Kein Gedränge. Dabei war das hier alles andere als ein Dorf. In der besten Zeit lebten im Gebiet dieser Stadt etwa 42.000 Menschen. Über 500 Bauwerke sind bekannt. Du teilst sie dir heute vermutlich mit ein paar Affen.

Die Pyramide vor dir ist gleich ein Trick. Sie sieht aus, als wäre sie allein. Aber dreh dich um: Auf der Ostseite liegt ein langer, bewachsener Hügel. Beide gehören zusammen und bilden einen Sonnenkalender. Man stand auf der Pyramide im Westen und beobachtete, wo über der langen Plattform die Sonne aufgeht. So wusste man, wann gepflanzt wird. Und der König wusste, wann er bedeutend in die Ferne schauen musste.

Auf der Ostseite stehen drei sehr alte Stelen. Eine davon trägt ein Datum aus dem Jahr 357 und ist damit das älteste datierte Denkmal der Stadt. Auf einer anderen, Stele 4, steht jemand auf einem ziemlich grotesken Kopf. Und dort fanden Forscher auch das Zeichen für den Namen der Stadt.

Noch eine Warnung mit Unterhaltungswert. 2005 wurde hier eine ganze Staffel der US-Show Survivor gedreht. 18 Leute, 39 Tage, Hitze, Ameisen zum Abendessen. Ihnen war so heiß, dass einige in den See gingen, trotz der Krokodile. Du gehst bitte nicht in den See. Du hast ja auch keine Million zu gewinnen.`,
  achten: ['Die restaurierte Pyramide im Westen des Platzes', 'Den langen, bewachsenen Hügel gegenüber: die Ostplattform', 'Drei alte Stelen auf der Ostseite'],
  weg: 'Nimm an der Gabelung den rechten Weg (Nordosten), die Calzada Galindo, bergauf zur Plaza B.' },
{ id: 'yb', ort: 'yaxha', titel: 'Plaza B', unter: 'Der Krieger mit den Kulleraugen',
  text: `Du bist jetzt am Fuß des höchsten Hügels der Stadt. Oben liegt die Ostakropolis mit Tempel 216, dem Tempel der Roten Hände. Der Name kommt von roten Handabdrücken an den Wänden. Jemand hat dort vor über tausend Jahren seine Hand in Farbe getaucht und gegen die Mauer gedrückt. Hallo, ich war hier.

Jetzt die schlechte Nachricht: Der Tempel ist gesperrt. Im Februar 2025 fand man Risse in der Fassade, seitdem ist die ganze Akropolis dort oben zu, und das kann dauern. Falls du in einem älteren Reiseführer liest, das sei der Platz für den Sonnenuntergang: war es. Wir haben eine Alternative, keine Sorge.

Dafür wartet hier unten ein echter Charakter. Such die Stele 11. Achtung, das ist kein typischer Maya-König mit Federn und Profil. Dieser Herr schaut dich frontal an, mit runden Augen wie eine Taucherbrille. Er trägt Schild und Speer und sieht aus wie eine Figur aus einem ganz anderen Comic. Ist er auch. So stellte man Krieger in Teotihuacan dar, der Riesenstadt in Mexiko, über tausend Kilometer entfernt. Die Augen gehören zum Regengott Tlaloc.

Was macht der hier? Im Jahr 378 mischten sich Leute mit Verbindungen nach Teotihuacan im nahen Tikal ein. Am selben Tag starb dort der König. Kurz danach tauchen auch in Yaxhá solche Bilder auf. Vielleicht waren die Fremden selbst hier. Vielleicht wollte man auch nur schnell zeigen, dass man mit den richtigen Leuten befreundet ist. Das hat in der Politik noch nie geschadet.`,
  achten: ['Stele 11: frontale Figur mit runden Augen, Schild und Speer (hier steht wohl eine Kopie)', 'Ruinen unter Schutzdächern am Hang der Ostakropolis', 'Absperrungen am Aufgang: bitte respektieren'],
  weg: 'Geh nach Norden weiter und an der Kreuzung rechts zur Plaza A mit den Zwillingspyramiden.' },
{ id: 'ya', ort: 'yaxha', titel: 'Plaza A', unter: 'Zwillingspyramiden, aber nicht ganz fertig',
  text: `Zwei Hügel, die sich anschauen. Herzlichen Glückwunsch, du stehst in einer absoluten Rarität.

In Tikal gibt es mehrere solcher Zwillingspyramiden. Eine im Osten, eine im Westen, dazwischen ein Festplatz. Gebaut für das Ende eines K'atun, das ist ein Kalenderabschnitt von knapp zwanzig Jahren. Man kann sich das vorstellen wie Silvester, nur seltener und mit deutlich mehr Architektur. Außerhalb von Tikal hat das fast niemand nachgemacht. Yaxhá schon. Offenbar wollte man hier zeigen: Das können wir auch.

Na ja. Fast. Forscher glauben, dass die Anlage nie ganz fertig wurde. Kennst du diese Baustellen, bei denen es immer heißt, nächstes Jahr? Diese hier läuft seit dem achten Jahrhundert.

Am Fuß der Westpyramide fand man Stele 13 mit dem Datum 793. Es ist das letzte Datum, das wir aus Yaxhá kennen. Und dann schau dir an, was danach passiert: Nur sechs Jahre später, 799, greift die Nachbarstadt Naranjo an und nimmt den König von Yaxhá gefangen. Er hieß K'inich Lakamtuun. Er hatte also gerade noch groß gefeiert und fand sich dann auf der falschen Seite der Geschichte wieder.

Naranjo und Yaxhá, das war überhaupt keine gute Nachbarschaft. Schon 710 hatte Naranjo die Stadt geplündert. Der König dort war gerade 22 und saß auf dem Thron, seit er fünf war. Fünf! Die Fäden zog lange seine Mutter, die berühmte Lady Six Sky. Auf ihren Denkmälern lässt sie sich darstellen, wie sie auf Gefangenen steht. Elternabende in Naranjo müssen interessant gewesen sein.`,
  achten: ['Zwei bewachsene Hügel im Osten und Westen des Platzes', 'Den niedrigen, ummauerten Bereich mit rundem Altar im Norden', 'Stele am Fuß der Westpyramide'],
  weg: 'Geh auf demselben Weg zurück und dann immer nach Westen, etwa 500 Meter, bis zur Plaza E und zum Ballspielplatz.' },
{ id: 'yball', ort: 'yaxha', titel: 'Ballspielplatz und Südakropolis', unter: 'Sport, Palast und gute Nachbarn',
  text: `Zwei schräge Mauern, dazwischen eine Gasse. Du stehst auf dem Spielfeld.

Gespielt wurde mit einem Ball aus Vollgummi, mehrere Kilo schwer. Und zwar mit der Hüfte. Probier in Gedanken mal aus, wie du einen Medizinball mit dem Hintern zurückspielst, dann hast du eine Idee, warum die Spieler dick gepolstert waren. Der Ball durfte den Boden möglichst nicht berühren und sprang von den schrägen Mauern zurück ins Spiel.

Und schau, wo der Platz liegt: direkt am Palast. Dahinter steigt die Südakropolis an, sechs Höfe, das Viertel der feinen Familien. Die besten Plätze hatte man also einfach auf der eigenen Terrasse. VIP-Loge, achtes Jahrhundert.

Wenn der Zugang offen ist, wirf einen Blick in die Räume mit den spitzen Gewölben. In einem davon haben Leute Bilder in die Wand geritzt, sogar einen Umzug mit vielen Figuren. Man darf sich gern vorstellen, dass da jemand bei einer sehr langen Zeremonie sehr schlecht aufgepasst hat.

Gleich nebenan liegt die Plaza der Vögel. Dort stehen zwei Stelen. Auf einer davon, Stele 31, trägt jemand einen Kopfschmuck, der größer ist als der Rest der Person.

Hier ist auch ein guter Moment, um einfach mal leise zu sein. Yaxhá ist bekannt für seine Tiere. Klammeraffen hangeln sich gern über die Wege, und wenn sie dich entdecken, schütteln sie Äste und werfen mit Zweigen. Das ist nicht böse gemeint. Du bist nur auf ihrem Spielfeld, und sie haben Heimvorteil.`,
  achten: ['Zwei parallele, schräge Mauern: das Spielfeld', 'Die Türen des Palasts dahinter', 'Stelen auf der Plaza der Vögel nebenan', 'Klammeraffen über dem Weg'],
  weg: 'Geh nach Norden zwischen den Hügeln hindurch. Nach etwa 250 Metern führt rechts eine Treppe in die Nordakropolis.' },
{ id: 'yn', ort: 'yaxha', titel: 'Nordakropolis', unter: 'Drei Pyramiden im Dreieck',
  text: `Das ist für viele der schönste Platz von Yaxhá. Du kommst durch einen schmalen Zugang, und plötzlich stehst du zwischen drei Pyramiden. Eine im Norden, eine im Osten, eine im Westen. Kein Horizont, nur Stein und Himmel.

Diese Dreiergruppe ist ein uraltes Muster. Die Maya erzählten, dass die Welt mit drei Steinen begann, die die Götter wie eine Feuerstelle hinlegten. In vielen Maya-Häusern kocht man bis heute auf drei Steinen. Wenn das stimmt, was manche Forscher vermuten, dann stehst du also in einer Küche. Der Küche des Universums.

Die Pyramide im Norden ist die höchste, etwa 27 Meter. Zuletzt durfte man über die alten Steinstufen hinauf. Eine Reisende nannte sie kürzlich tückisch, und ich will ihr da nicht widersprechen. Die Stufen sind hoch und schmal. Geh seitlich, nimm die Hände dazu, und wenn es nass ist oder du unsicher bist, lass es. Von unten ist es genauso schön, und unten gibt es Schatten.

Weißt du, wer das hier alles bekannt gemacht hat? Teobert Maler, 1904. Ein Einzelgänger mit großer Kamera, der sich mit fast allen verkrachte. In Tikal hatte er schon allein in einem Palast übernachtet, das geladene Gewehr neben sich, während draußen die Jaguare brüllten. Er schrieb, er habe ihnen mit heiterem Interesse zugehört.

Mach das doch jetzt auch mal. Setz dich hin, eine Minute, kein Handy. Heiteres Interesse. Wenn etwas brüllt, ist es wahrscheinlich nur ein Affe. Wahrscheinlich.`,
  achten: ['Drei Pyramiden rund um einen engen Platz', 'Abgerundete Ecken an den Sockeln', 'Kleiner Palast mit Räumen im Südwesten', 'Steile, schmale Stufen: nur bei Trockenheit und wenn erlaubt'],
  weg: 'Verlass den Platz im Nordwesten. Auf dem breiten Damm geht es rechts (Norden) etwa 200 Meter zur Maler-Gruppe.' },
{ id: 'ym', ort: 'yaxha', titel: 'Maler-Gruppe', unter: 'Der Platz der Schatten',
  text: `Du bist gerade über die Calzada Blom gelaufen. Heute ein Waldweg, damals ein breiter, heller Prachtdamm, auf dem man gesehen wurde. Neben solchen Straßen lagen Wasserbecken. Die Straße war leicht geneigt, der Regen lief hinunter und wurde gesammelt. Flaniermeile und Wasserleitung in einem. Da kann sich manche Stadtplanung etwas abschauen.

Und hier am Ende: der Platz der Schatten. Man ahnt, woher der Name kommt. Drei Pyramiden stehen unter hohen Bäumen. Um diese Ecke machen die meisten Gruppen einen Bogen, weil es ein paar Minuten extra sind. Also Glückwunsch, die Ruhe hast du dir erlaufen.

Benannt ist die Gruppe nach Teobert Maler, dem Mann, der Yaxhá 1904 als Erster beschrieb. Er war ein schwieriger Mensch und ein großartiger Fotograf. Während andere Ruinen romantisch zeichneten, schleppte er schwere Glasplatten durch den Dschungel. Man muss sich das vorstellen: Mücken, Regenzeit, Maultiere, und hinten drauf hundert zerbrechliche Fotos.

Hier haben sich noch spät Menschen versammelt. In Yaxhá gab es nämlich keinen großen Knall. Während in Tikal nach und nach die Lichter ausgingen, wurde hier noch eine Weile weitergebaut. Die feine Gesellschaft tat offenbar, was sie immer tut: so, als wäre nichts.

Irgendwann war dann doch Schluss. Später lebten Menschen vor allem auf den Inseln im See. Die kamen ab und zu herüber, aßen etwas zwischen den Pyramiden der Vorfahren und ließen ihre Scherben liegen. Ja, auch Picknickmüll wird irgendwann Archäologie. Deinen nimmst du bitte trotzdem mit.`,
  achten: ['Drei Pyramiden unter hohen Bäumen', 'Eine Stele vor der Pyramide im Osten', 'Den breiten Damm, auf dem du gekommen bist'],
  weg: 'Geh den Damm zurück nach Süden, immer geradeaus an der Südakropolis vorbei und hinunter zum See, rund 1 Kilometer.' },
{ id: 'ysee', ort: 'yaxha', titel: 'Calzada del Lago', unter: 'Der alte Hafen am See',
  text: `Da ist es, das blaugrüne Wasser, das der Stadt ihren Namen gab.

Stell dir vor, du kommst im Jahr 750 hier an, mit dem Kanu. Über dir auf dem Hügel leuchten weiße und rote Tempel. Vom Ufer führt ein breiter Damm schnurgerade hinauf in die Stadt. Du ziehst dein Boot an Land, hebst deine Waren auf die Schulter, und dann steht da jemand und will erst mal hineinschauen. Forscher vermuten nämlich, dass am Damm so etwas wie eine Zollstation war. Manche Dinge ändern sich einfach nie.

Am See steht auch eine Stele ohne jede Verzierung. Vielleicht stand auf ihr einmal etwas in Farbe. Ich hoffe auf: Bitte Schuhe abputzen.

Siehst du die Inseln? Auf einer davon liegt Topoxté. Als die großen Städte ringsum längst verlassen waren, lebten dort noch Menschen und bauten kleine Tempel. Man kann mit dem Boot hinüberfahren, das dauert mit Besichtigung etwa zwei Stunden. Frag am Eingang, wenn du Zeit hast.

Und nun zum wichtigsten Satz dieser Tour. Geh nicht ins Wasser. Auch nicht nur mit den Füßen. Auch nicht nur ganz kurz fürs Foto. Hier leben Krokodile, und die haben sehr viel Geduld und sehr wenig Humor. Halte ein paar Meter Abstand vom Ufer und schau lieber auf das Wasser. Zwei kleine Knubbel und eine Nase, die sich nicht bewegen? Das ist kein Ast.

So, und jetzt kommt das Finale. Dafür geht es wieder bergauf. Aber ich verspreche dir: Das lohnt sich.`,
  achten: ['Den geraden, breiten Damm hinauf zur Stadt', 'Die Inseln im See, eine davon ist Topoxté', 'Krokodile: Abstand zum Ufer halten, nicht baden'],
  weg: 'Geh den Damm wieder hinauf bis zur ersten großen Kreuzung und dort links (Nordwesten) hoch zur Plaza F.' },
{ id: 'yf', ort: 'yaxha', titel: 'Plaza F', unter: 'Sonnenuntergang über dem Dschungel',
  text: `Das ist der Platz für das große Finale. Der Hügel vor dir ist eine Pyramide, auch wenn sie sich gut verkleidet hat. Sie ist fast nicht restauriert. Aber auf der Westseite führt eine Holztreppe hinauf, und oben wartet einer der besten Ausblicke im ganzen Petén.

Seit Tempel 216 gesperrt ist, kommen die meisten zum Sonnenuntergang hierher. Wenn du abends da bist, sei früh dran, oben ist nicht unendlich Platz.

Oben siehst du den See, den Wald und in der Ferne die Spitze von Tempel 216. Und du stehst wieder in einem Kalender. Wie am ersten Platz gehört zu dieser Pyramide eine lange Plattform im Osten. Priester standen hier und warteten auf den Sonnenaufgang. Du wartest auf das andere Ende des Tages, das ist nur fair.

Sobald die Sonne tief steht, wird der Wald laut. Erst die Papageien, die paarweise nach Hause fliegen und sich dabei streiten. Dann die Tukane. Und dann, meistens genau, wenn es feierlich wird, fangen die Brüllaffen an. Das ist die Stelle, an der Yaxhá Tikal schlägt.

Denk kurz daran, wer hier schon alles gestanden hat. Ein König, der sechs Jahre nach seinem großen Fest gefangen wurde. Händler, die über den Zoll schimpften. Ein mürrischer Fotograf. Achtzehn hungrige Fernsehkandidaten. Und jetzt du.

Zwei praktische Dinge noch. Nimm eine Taschenlampe mit, denn hier wird es schnell dunkel, und unter den Bäumen noch schneller. Und geh gleich nach Sonnenuntergang los, bevor du nur noch hörst, was da raschelt. Danke fürs Mitgehen, und buen viaje!`,
  achten: ['Holztreppe auf der West- und Nordwestseite', 'See und Tempel 216 im Blick von oben', 'Brüllaffen, Papageien und Tukane am Abend', 'Taschenlampe für den Rückweg'],
  weg: 'Zurück hinunter zur Kreuzung, dann nach Osten und über die Calzada Lincoln nach Südosten bis zum Parkplatz.' },
];
