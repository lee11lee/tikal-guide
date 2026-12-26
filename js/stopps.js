// Inhalte der Tour. id passt zu den Orten in karte.js. text wird vorgelesen (Absätze = Sprechpausen).
// Nach Textänderungen gilt die gespeicherte Tondatei als veraltet und wird beim nächsten Laden neu erzeugt.
export const STOPPS = [
{ id: 'ceiba', titel: 'Die Ceiba', unter: 'Weltenbaum und Auftakt',
  text: `Willkommen in Tikal. Oder in Yax Mutul, wie die Stadt wahrscheinlich hieß, als hier noch Könige regierten. Der Name Tikal kam erst viel später.

Schau dir den großen Baum hier an. Das ist eine Ceiba, ein Kapokbaum, heute der Nationalbaum von Guatemala. Für die Maya war sie weit mehr als ein Baum. Sie stellten sich die Welt in drei Ebenen vor: unten die Unterwelt, in der Mitte die Erde und darüber der Himmel. Die Ceiba verband alle drei. Ihre Wurzeln reichten zu den Ahnen, der Stamm stand in der Welt der Menschen und die Krone trug den Himmel. Behalte dieses Bild im Kopf. Auch die Pyramiden, die du gleich siehst, verbinden unten und oben: tief im Inneren oft ein Grab, ganz oben ein Tempel.

Rund um dich lag einmal eine der größten Städte der Maya. Menschen lebten hier schon Jahrhunderte vor Christus. Ihre größte Zeit hatte die Stadt etwa zwischen 200 und 900 nach Christus. Wie viele Menschen hier wohnten, ist umstritten, Schätzungen reichen von einigen Zehntausend bis über hunderttausend. Der Wald, durch den du gehst, war damals kein dichter Dschungel, sondern Stadt: Plätze, Häuser, Gärten und Wasserbecken.

Und noch etwas ist erstaunlich: Es gibt hier keinen Fluss und keinen See. Eine ganze Großstadt lebte vom Regen, den sie auffing und speicherte. Unebenheiten im Gelände sind deshalb selten Zufall. Fast jeder Hügel, an dem du heute vorbeikommst, ist ein Gebäude, das noch niemand ausgegraben hat.`,
  achten: ['Pflanzen, die auf den Ästen wachsen: Bromelien und andere Aufsitzer', 'Den hohen, geraden Stamm und die breite Krone', 'Hügel links und rechts vom Weg: meist verschüttete Gebäude'],
  weg: 'Nimm an der Gabelung den Weg nach rechts (Norden) und biege dann links auf den Pfad zu Komplex Q.' },
{ id: 'q', titel: 'Komplex Q', unter: 'Zwillingspyramiden, 771 n. Chr.',
  text: `Du stehst im größten Zwillingspyramiden-Komplex von Tikal. Der König Yax Nuun Ahiin der Zweite ließ ihn im Jahr 771 bauen, und zwar für ein einziges Ereignis: das Ende eines K'atun.

Ein K'atun ist eine Einheit im Kalender der Maya und dauert knapp zwanzig Jahre. Wenn einer zu Ende ging, war das ungefähr so, als würden wir eine Jahrzehntwende und eine Krönung am selben Tag feiern. In der späten klassischen Zeit baute Tikal dafür jedes Mal eine ganz neue Anlage. Sechs davon entstanden zwischen 692 und 790.

Der Plan ist immer gleich. Im Osten und im Westen steht je eine Pyramide, dort wo die Sonne auf- und untergeht. Beide haben Treppen auf allen vier Seiten und oben keinen Tempel. Oben war eine offene Plattform. Im Süden steht ein langes, niedriges Gebäude mit neun Eingängen. Im Norden liegt ein ummauerter Hof ohne Dach, und darin stand der König selbst, in Stein gemeißelt. Osten, Westen, Unterwelt und Himmel: Der König steht am Platz des Himmels, mitten im Lauf der Sonne.

Vor der restaurierten Ostpyramide siehst du eine Reihe glatter Stelen mit runden Altären davor. Sie tragen keine Schrift. Vielleicht waren sie einmal bemalt, sicher wissen wir das nicht.

Geh auch zum Hof im Norden, durch den schmalen Eingang mit dem spitzen Gewölbe. Dort steht Stele 22. Sie zeigt den König, wie er bei der Zeremonie etwas aus der Hand streut. Sein Gesicht wurde schon in alter Zeit absichtlich zerstört.`,
  achten: ['Treppen auf allen vier Seiten der Ostpyramide', 'Die Reihe glatter Stelen mit runden Altären', 'Stele 22 im Hof auf der Nordseite: das zerstörte Gesicht des Königs', 'Die Westpyramide gegenüber: noch überwachsen'],
  weg: 'Geh nach Westen weiter, an der überwachsenen Westpyramide vorbei. Komplex R liegt gleich dahinter.' },
{ id: 'r', titel: 'Komplex R', unter: 'Das nächste K’atun, 790 n. Chr.',
  text: `Neunzehn Jahre und ein paar Monate nach Komplex Q stand schon die nächste Anlage da. Das ist Komplex R, eingeweiht im Jahr 790. Der Plan ist derselbe wie vorhin, nur wurde hier kaum restauriert.

Genau das macht den Ort spannend. Vergleiche die beiden Hügel mit der Pyramide, die du gerade gesehen hast. So sah fast ganz Tikal aus, bevor die Archäologen kamen. Wurzeln schieben sich zwischen die Steine, Regen spült den Mörtel aus, und nach ein paar Jahrhunderten bleibt ein bewaldeter Hügel. Viele Gebäude lässt man heute bewusst so. Unter der Erde sind sie besser geschützt als freigelegt in Sonne und Regen.

Hier lohnt sich ein kurzer Blick auf die Zahlen der Maya. Sie kamen mit drei Zeichen aus: Ein Punkt ist eins, ein Balken ist fünf, und eine Muschel steht für null. Sie rechneten im Zwanzigersystem und nutzten die Null lange bevor sie in Europa üblich wurde. Das Datum von Komplex Q lautet neun, siebzehn, null, null, null. Komplex R trägt die Zahl danach: neun, achtzehn, null, null, null. Die Zeichnung in der App zeigt dir, wie das geschrieben aussieht. Wenn du heute vor einer Stele stehst, such nach Balken und Punkten. Meist sind sie das Erste, was man erkennt.

Komplex R war einer der letzten Bauten dieser Art. Keine hundert Jahre später wurde in Tikal kein Denkmal mehr aufgestellt.`,
  achten: ['Zwei bewachsene Hügel: die beiden Pyramiden', 'Wurzeln, die Mauern auseinanderdrücken', 'Balken und Punkte auf Stelen: Balken = 5, Punkt = 1'],
  weg: 'Weiter nach Westen bis zum breiten Damm, dann links (Süden) die Calzada Maler hinunter. Sie führt direkt hinter Tempel I.' },
{ id: 'plaza', titel: 'Gran Plaza', unter: 'Das Herz der Stadt',
  text: `Das ist er, der große Platz. Geh ruhig in die Mitte und dreh dich einmal langsam um.

Im Osten steht Tempel Eins, schmal und steil. Gegenüber im Westen Tempel Zwei, breiter und niedriger. Im Norden steigt die Nordakropolis an, der Friedhof der Könige. Im Süden liegt die Zentralakropolis, der Palast. Tod im Norden, Leben im Süden, und dazwischen der Platz für alle.

Die Wiese unter deinen Füßen war damals keine Wiese. Der Platz war mit Kalkputz überzogen und wurde über die Jahrhunderte mehrmals erneuert. Stell dir eine helle, glatte Fläche vor, die in der Sonne blendet. Auch die Tempel waren verputzt und bemalt, vermutlich vor allem in Rot. Die grauen Steine, die wir heute so schön finden, sollte eigentlich niemand sehen.

Hier trafen sich die Menschen zu Zeremonien, die der König hoch über ihnen vollzog. Zwischen den Stelen brannte Copal, ein Baumharz, das duftet wie Weihrauch. Auch heute siehst du manchmal Feuerstellen auf dem Platz. Tikal ist kein totes Museum. Maya aus Guatemala halten hier bis heute Zeremonien ab. Wenn gerade eine stattfindet, halte bitte Abstand und fotografiere nicht einfach drauflos.

Vor der Nordakropolis stehen Stelen und Altäre in Reihen. Auf einer davon, Stele 11, steht das letzte bekannte Datum der Stadt: das Jahr 869. Danach schweigen die Steine von Tikal.

Nimm dir hier Zeit. Die nächsten vier Stopps liegen alle rund um diesen Platz. Du kannst dich also auch hinsetzen und zuhören.`,
  achten: ['Die Reihen aus Stelen und Altären vor der Nordtreppe', 'Feuerstellen heutiger Zeremonien', 'Den schmalen Ballspielplatz direkt südlich von Tempel I'],
  weg: 'Die nächsten Stopps liegen alle am Platz. Geh zur Ostseite vor die Treppe von Tempel I.' },
{ id: 't1', titel: 'Tempel I', unter: 'Tempel des Großen Jaguars, um 734',
  text: `Vor dir steht das Wahrzeichen von Tikal: Tempel Eins, der Tempel des Großen Jaguars. Rund 47 Meter hoch, neun Stufen, und die Neun ist wohl kein Zufall. Sie wird oft mit den neun Ebenen der Unterwelt verbunden.

Dieser Tempel erzählt die Geschichte eines Comebacks. Im Jahr 562 wurde Tikal von seinen Rivalen besiegt. Danach stellte die Stadt mehr als hundert Jahre lang fast keine Denkmäler auf. Forscher nennen das den Hiatus, die große Lücke. Dann kam 682 ein Mann auf den Thron, der alles drehte: Jasaw Chan K'awiil der Erste. Im August 695 schlug er den Erzfeind Calakmul. Tikal war zurück.

Als er um 734 starb, bestattete man ihn genau hier, unter der Pyramide. 1962 gruben Archäologen einen Tunnel in den Bau und brachen von oben in die Grabkammer ein. Drinnen lag der König auf einem Steinpodest, umgeben von Jade, Muscheln, Perlen und Gefäßen. Dazu fand man fein geritzte Knochen. Auf einem davon fährt der Maisgott in einem Kanu, begleitet von Tieren, in Richtung Jenseits. Eine Nachbildung des Grabes und viele Funde gehören zum Museum am Parkeingang.

Der hohe Aufbau ganz oben heißt Dachkamm. Er hatte keinen Raum, den man nutzen konnte. Er war eine riesige Werbetafel: Darauf saß einmal das Bild des Königs auf seinem Thron, bemalt und weithin sichtbar. Mit etwas Fantasie erkennst du noch Umrisse.

Hinaufsteigen darfst du nicht. Die Treppe ist steil und der Stein empfindlich.`,
  achten: ['Neun Stufen vom Boden bis zum Tempel', 'Umrisse der sitzenden Figur auf dem Dachkamm (am besten bei Seitenlicht)', 'Die Schnittzeichnung in der App: Das Grab liegt unter dem Platzniveau'],
  weg: 'Geh quer über den Platz zu Tempel II gegenüber.' },
{ id: 't2', titel: 'Tempel II', unter: 'Tempel der Masken, um 700',
  text: `Dreh dich so, dass du Tempel Eins und Tempel Zwei gleichzeitig siehst. Die beiden schauen einander an, und das ist Absicht. Tempel Zwei ließ derselbe König bauen, Jasaw Chan K'awiil, vermutlich zu Ehren seiner Frau. Sie hieß Kalajuun Une' Mo', oft übersetzt als Frau Zwölf Ara. Auf einem geschnitzten Türbalken war eine vornehme Frau abgebildet, die sie wohl zeigt. Ihr Grab hat man hier aber nie gefunden.

Mit etwa 38 Metern ist dieser Tempel niedriger als sein Gegenüber, dafür breiter und ruhiger. Er hat nur drei große Stufen statt neun. Neben der Treppe saßen riesige Masken, von denen der Name kommt. Sie sind stark verwittert. Such nach großen, runden Formen, die einmal Augen und Nasen waren.

Achte auf die Bauweise. Außen siehst du sauber behauenen Kalkstein. Innen ist die Pyramide mit Schutt und Mörtel gefüllt. Die Maya hatten keine Metallwerkzeuge und keine Lasttiere, und sie nutzten das Rad nicht zum Transport. Jeder Stein kam mit Menschenkraft hierher und wurde mit Stein bearbeitet, vor allem mit Feuerstein.

Und dann der Kalkputz. Um Kalk zu brennen, braucht man Unmengen Holz. Für die großen Bauten wurde viel Wald gefällt. Manche Forscher sehen darin einen Teil der Erklärung, warum es der Stadt später schlecht ging.

An der Rückseite führt eine Holztreppe auf eine Plattform. Sie war im Herbst 2026 wegen Arbeiten gesperrt und sollte Ende Oktober wieder öffnen. Verlass dich auf die Schilder vor Ort. Wenn sie offen ist, bekommst du von dort den klassischen Blick auf Tempel Eins.`,
  achten: ['Verwitterte Masken neben der Treppe', 'Drei breite Stufen statt neun wie gegenüber', 'Holztreppe auf der Rückseite: nur wenn sie offen ist'],
  weg: 'Geh zur Nordseite des Platzes, zu den Stelenreihen.' },
{ id: 'nord', titel: 'Nordakropolis', unter: 'Friedhof der Könige, ab 350 v. Chr.',
  text: `Diese Terrasse mit ihren vielen Tempeln ist der älteste Teil am Platz. Die ersten Bauten entstanden hier um 350 vor Christus, Spuren von Menschen sind noch älter. Mehr als tausend Jahre lang bauten die Herrscher hier immer weiter, und zwar übereinander. Ein alter Tempel wurde nicht abgerissen, sondern eingepackt: Der neue kam einfach darüber. Unter dem, was du siehst, stecken also viele ältere Schichten, wie bei einer Zwiebel.

Und in den Schichten liegen die Könige. Einer von ihnen war Yax Nuun Ahiin der Erste. Seine Geschichte beginnt mit einem Einschnitt. Im Januar 378 kam ein Fremder namens Siyaj K'ak' in die Stadt, sein Name bedeutet so viel wie: aus Feuer geboren. Er stand mit der Riesenstadt Teotihuacan in Verbindung, mehr als tausend Kilometer entfernt in Mexiko. Am selben Tag starb der König von Tikal. Kurz darauf saß Yax Nuun Ahiin auf dem Thron, wohl noch jung und selbst mit Teotihuacan verbunden. Ob das eine Eroberung war, ein Putsch oder ein Bündnis, darüber streiten Forscher bis heute. Begraben ist er hier vorne unter Tempel 34, zusammen mit neun Menschen, die man opferte, und einem Kaiman ohne Kopf.

Sein Sohn war Siyaj Chan K'awiil der Zweite. Er wurde im Jahr 457 unter Tempel 33 beigesetzt, in der Mitte der vorderen Reihe. Die letzte Fassung dieses Tempels, 33 Meter hoch, haben Archäologen 1965 abgetragen, um an die Schichten darunter zu kommen. Heute würde man das nicht mehr so machen.

Such unter den Schutzdächern nach den großen Masken aus Stuck. Das sind Gesichter von Göttern, die früher die Treppen eingerahmt haben. Später wurden sie überbaut, und genau deshalb sind sie erhalten.`,
  achten: ['Große Stuckmasken unter Schutzdächern', 'Mauern verschiedener Bauphasen, die ineinanderstecken', 'Stelen: Balken und Punkte der Datumsangaben'],
  weg: 'Geh zurück über den Platz zur Südseite. Dort führt eine Treppe in die Zentralakropolis.' },
{ id: 'zentral', titel: 'Zentralakropolis', unter: 'Der Königspalast',
  text: `Hier wurde gelebt, verwaltet und vermutlich auch intrigiert. Die Zentralakropolis ist ein Palastviertel mit sechs Innenhöfen und Dutzenden Gebäuden auf mehreren Ebenen. Den Kern soll König Chak Tok Ich'aak im vierten Jahrhundert gebaut haben. Danach wurde jahrhundertelang angebaut, aufgestockt und umgebaut. Deshalb wirkt alles wie ein Labyrinth.

Geh in einen der Räume und warte kurz, bis sich deine Augen angepasst haben. Die Räume sind lang und schmal, und das liegt an der Decke. Die Maya bauten keine echten Bögen mit Schlussstein. Sie schoben die Steine von beiden Seiten Reihe für Reihe ein Stück weiter nach innen, bis oben nur noch eine schmale Lücke blieb, die ein Deckstein schloss. Das nennt man Kraggewölbe. Es hält gut, erlaubt aber keine breiten Räume.

In manchen Räumen siehst du steinerne Bänke. Sie dienten zum Sitzen, Empfangen und Schlafen, wohl mit Matten und Fellen darauf. Türbalken und Querhölzer sind aus dem Holz des Sapodilla-Baums. Es ist so hart, dass manche Balken über tausend Jahre überdauert haben. Aus dem Saft desselben Baums kommt übrigens Chicle, der Rohstoff für den ersten Kaugummi.

Eines der Gebäude heißt Maler-Palast, nach dem Forscher Teobert Maler. Er hat Tikal um 1900 erkundet, fotografiert und in genau diesem Gebäude gewohnt.

Südlich, hinter dem Palast, fällt das Gelände steil ab. Dort lag eines der großen Wasserbecken der Stadt. Untersuchungen des Schlamms zeigen, dass das Wasser gegen Ende mit Quecksilber und giftigen Algen belastet war. Das Quecksilber kam wohl vom roten Farbstoff Zinnober. Ausgerechnet die Königsfamilie trank vermutlich das schlechteste Wasser.`,
  achten: ['Kraggewölbe: Die Steine rücken nach oben hin zusammen', 'Steinbänke in den Räumen', 'Alte Holzbalken über den Türen', 'Steile, rutschige Stufen: langsam gehen'],
  weg: 'Zurück zum Platz und an Tempel II vorbei nach Westen. Nach etwa 200 Metern steht Tempel III rechts vom Weg im Wald.' },
{ id: 't3', titel: 'Tempel III', unter: 'Tempel des Jaguarpriesters, um 810',
  text: `Schau nach oben. Zwischen den Bäumen steht Tempel Drei, rund 55 Meter hoch und größtenteils nicht restauriert. Nur der obere Teil ist gesichert. Du siehst ihn also fast so, wie ihn die ersten Entdecker sahen.

Er ist die letzte große Pyramide von Tikal. Eine Stele an seinem Fuß nennt ein Datum im Jahr 810. Vermutlich ist er das Grabmal eines Königs, von dem wir fast nichts wissen. Man nennt ihn Dunkle Sonne. Im Tempel oben gibt es einen geschnitzten Türbalken mit einer sehr beleibten Figur im Jaguarfell. Von ihr hat der Tempel seinen Beinamen. Der Balken ist noch an seinem Platz, das ist in Tikal eine Seltenheit. Besuchen darf man ihn nicht.

Das ist ein guter Ort für die große Frage: Warum wurde diese Stadt verlassen? Eine einzelne Ursache gab es wohl nicht. Aus Tropfsteinen und Seeschlamm der Region kennen wir mehrere schwere Dürren im neunten Jahrhundert. Für eine Stadt, die nur vom Regen lebt, ist das eine Katastrophe. Dazu kamen Kriege zwischen den Städten, viele Menschen auf engem Raum, ausgelaugte Böden und gefällte Wälder. Und wenn der König verspricht, für Regen zu sorgen, und der Regen kommt nicht, dann glaubt ihm irgendwann niemand mehr.

Die Menschen verschwanden aber nicht. Sie zogen weg, nach und nach, zu anderen Orten mit mehr Wasser. Heute sprechen Millionen Menschen in Guatemala, Mexiko und Belize Maya-Sprachen. Die Städte wurden verlassen, das Volk lebt weiter.`,
  achten: ['Den Dachkamm hoch über den Baumkronen', 'Stele und Altar am Fuß der Pyramide', 'Kurz danach am Weg: der Palast der Fledermäuse mit erhaltenen Räumen'],
  weg: 'Folge der Calzada Tozzer nach Westen, am Palast der Fledermäuse vorbei bis Komplex N.' },
{ id: 'n', titel: 'Komplex N', unter: 'Stele 16 und Altar 5, 711 n. Chr.',
  text: `Den Bauplan kennst du schon: wieder ein Zwillingspyramiden-Komplex, diesmal aus dem Jahr 711. Bauherr war Jasaw Chan K'awiil, der König aus Tempel Eins. Er war es, der diese Art von Feieranlage im großen Stil wiederbelebte.

Die Pyramiden hier sind kaum freigelegt. Berühmt ist Komplex N wegen zweier Steine, die zu den schönsten von Tikal zählen: Stele 16 und Altar 5. Die Stele zeigt den König frontal, mit einem gewaltigen Kopfschmuck aus Federn.

Altar 5 ist noch ungewöhnlicher. Auf der runden Platte knien zwei vornehm gekleidete Männer vor einem Stapel aus Knochen, obenauf ein Schädel. Der Text drumherum erzählt von einer adeligen Frau. Offenbar wurde ihr Grab Jahre nach ihrem Tod geöffnet, und man holte ihre Gebeine heraus, vermutlich um sie neu zu bestatten. Einer der beiden Männer ist wohl der König selbst. Der andere kam vielleicht aus einer Stadt, die eigentlich zum Feind hielt. Stimmt das, dann steht hier ein Stück Diplomatie in Stein: zwei Rivalen, verbunden durch eine Tote.

Ob du hier das Original oder eine Kopie siehst, kann wechseln, denn wertvolle Stücke werden in Museen geschützt. Achte auf Hinweistafeln.

Und hör mal genau hin. In diesem Teil des Parks sind oft Brüllaffen unterwegs. Ihr Ruf klingt nach einem sehr großen Raubtier, dabei fressen sie vor allem Blätter. Unter den Bäumen, in denen sie sitzen, bleibt man trotzdem besser nicht stehen. Von dort kommt nicht nur Lärm.`,
  achten: ['Stele 16: der König mit großem Federschmuck', 'Altar 5: zwei kniende Männer, dazwischen Knochen und Schädel', 'Brüllaffen und Klammeraffen in den Kronen'],
  weg: 'Weiter nach Westen, der Weg steigt leicht an. Am Fuß von Tempel IV beginnt die Holztreppe.' },
{ id: 't4', titel: 'Tempel IV', unter: 'Höchster Bau der Stadt, um 741',
  text: `Vor dir liegt der größte Bau von Tikal: Tempel Vier, je nach Messung 65 bis 70 Meter hoch. Von hier unten merkst du davon wenig, weil der Sockel noch überwachsen ist. Etwa 190.000 Kubikmeter Material stecken darin.

Gebaut hat ihn um 741 Yik'in Chan K'awiil, der Sohn des Königs aus Tempel Eins. Der Vater hatte Tikal gerettet, der Sohn machte die Stadt zur Großmacht. Er besiegte die Verbündeten von Calakmul im Westen und im Osten und ließ das auf Türbalken schnitzen. Zwei dieser prächtigen Holzbalken ließ der Schweizer Gustav Bernoulli 1877 ausbauen. Sie sind heute in einem Museum in Basel.

Hinauf geht es über eine moderne Holztreppe. Geh langsam, trink vorher etwas und halte dich fest, besonders wenn es feucht ist. Oben setzt du dich am besten auf die Stufen und schaust nach Osten.

Aus dem grünen Meer ragen Steinspitzen. Von links nach rechts siehst du zuerst dicht beieinander Tempel Eins und Tempel Zwei, dann den hohen Kamm von Tempel Drei. Weiter rechts folgt Tempel Fünf, und ganz rechts, viel näher, liegt die große Pyramide von Mundo Perdido. In der App findest du dazu eine Skizze.

Vielleicht kommt dir der Blick bekannt vor. Im ersten Star-Wars-Film von 1977 landet hier der Millennium Falke auf dem Mond Yavin Vier.

Und nun stell dir vor, der Wald wäre weg. 2018 veröffentlichten Forscher Laserscans aus der Luft, die durch das Blätterdach hindurch messen. Sie fanden im nördlichen Petén über 60.000 bisher unbekannte Bauten: Häuser, Dämme, Terrassen, Befestigungen. Das meiste liegt noch immer dort draußen unter den Bäumen.`,
  achten: ['Von oben: die Tempelspitzen, siehe Skizze', 'Tukane und Papageien auf Augenhöhe, vor allem morgens und abends', 'Oben gilt: hinter Absperrungen bleiben und am Rand aufpassen'],
  weg: 'Geh unten nach Süden. Der Pfad führt an alten Kalköfen vorbei nach Mundo Perdido, etwa 500 Meter.' },
{ id: 'mundo', titel: 'Mundo Perdido', unter: 'Die verlorene Welt, ab 600 v. Chr.',
  text: `Mundo Perdido, die verlorene Welt. Der Name stammt von den Archäologen, angelehnt an den Roman von Arthur Conan Doyle. Hier bist du in einem der ältesten Teile von Tikal. Die ersten Bauten entstanden um 600 vor Christus, mehr als tausend Jahre vor Tempel Eins.

Die große Pyramide wurde fünfmal gebaut, jede Fassung über der vorigen. Die erste war keine drei Meter hoch. Die letzte aus dem dritten Jahrhundert bringt es auf rund 31 Meter und war damals wohl das höchste Gebäude der Stadt. Auch sie hat Treppen auf mehreren Seiten und oben keinen großen Steintempel.

Das Besondere ist ihre Aufgabe. Stell dir vor, du stehst auf der Osttreppe und schaust zum Sonnenaufgang. Drüben auf der langen Plattform standen drei kleine Tempel nebeneinander. Zur Tagundnachtgleiche ging die Sonne in der Mitte auf, zu den Sonnenwenden an den Seiten. Die ganze Anlage war also ein Kalender aus Stein. Archäologen nennen das eine E-Gruppe. Viele frühe Maya-Städte hatten so etwas.

Schau auch zum Tempel im Norden der Anlage, mit der Nummer 5C-49. Seine Stufen wechseln zwischen einer schrägen Fläche und einem senkrechten, gerahmten Feld. Dieser Stil heißt Talud-Tablero und ist typisch für Teotihuacan in Mexiko. Hier siehst du also den fremden Einfluss, von dem ich an der Nordakropolis erzählt habe, direkt an der Fassade. Vor den Grabungen nutzte übrigens ein Jaguar diesen Tempel als Unterschlupf.

Die Pyramide darf man meist über eine Treppe besteigen. Der Rundblick ist großartig und oft ruhiger als auf Tempel Vier. Die Stufen sind steil, also nimm dir Zeit, vor allem beim Hinuntergehen.`,
  achten: ['Reste großer Masken neben den Treppen', 'Tempel 5C-49: schräge Fläche, darüber gerahmtes Feld', 'Die lange Ostplattform, über der die Sonne aufging', 'Agutis und Nasenbären auf der Wiese'],
  weg: 'Geh nach Osten aus der Anlage hinaus und dann rechts (Süden) auf die Plaza de los Siete Templos.' },
{ id: 'sieben', titel: 'Platz der sieben Tempel', unter: 'Und ein dreifacher Ballspielplatz',
  text: `Auf der Ostseite dieses Platzes stehen sieben kleine Tempel in einer Reihe, fast wie eine Häuserzeile. Der mittlere ist der größte. Sie stammen aus der späten klassischen Zeit, der Platz selbst ist viel älter. Wozu man sieben fast gleiche Tempel nebeneinander brauchte, weiß man nicht genau.

Auf der Nordseite liegt etwas, das es so kaum irgendwo gibt: drei Ballspielplätze direkt nebeneinander.

Das Ballspiel war bei den Maya Sport, Spektakel und Ritual zugleich. Gespielt wurde mit einem Ball aus Vollgummi, der mehrere Kilo schwer sein konnte. Man schlug ihn vor allem mit der Hüfte, nicht mit Händen oder Füßen, und trug dafür dicke Schutzgürtel. Gummi war übrigens eine Erfindung dieser Region. Als die Spanier ankamen, staunten sie über Bälle, die von selbst wieder hochsprangen.

Hinter dem Spiel steckt eine Geschichte, die im Popol Vuh steht, dem heiligen Buch der K'iche'-Maya aus dem Hochland von Guatemala. Zwei Brüder, die Heldenzwillinge, werden von den Herren der Unterwelt zum Ballspiel herausgefordert. Mit List und Mut besiegen sie den Tod und steigen am Ende als Sonne und Mond in den Himmel auf. So wurde jeder Ballspielplatz auch zu einem Tor in die Unterwelt.

Und die Menschenopfer? Die gab es, vor allem bei Kriegsgefangenen, und manche Bilder verbinden sie mit dem Ballspiel. Dass nach jedem Spiel jemand sterben musste, ist aber ein Mythos. Meistens war es wohl einfach ein Spiel, mit Wetten, Lärm und schlechten Verlierern.

Der Platz liegt abseits der Hauptwege. Oft hat man ihn fast für sich allein.`,
  achten: ['Sieben kleine Tempel in einer Reihe im Osten', 'Im Norden: die niedrigen Mauern der drei Ballspielplätze', 'Schatten und Ruhe für eine Trinkpause'],
  weg: 'Verlasse den Platz im Süden und geh nach Osten. Nach etwa 300 Metern stehst du an Tempel V.' },
{ id: 't5', titel: 'Tempel V', unter: 'Zweithöchster Bau, 7. Jahrhundert',
  text: `Tempel Fünf ist mit 57 Metern der zweithöchste Bau der Stadt, und viele finden ihn den schönsten. Er steht ganz für sich und schaut nach Norden, Richtung Palast.

Sieh dir die Ecken an. Bei den anderen großen Tempeln sind sie scharf, hier sind sie abgerundet. Das gibt es in Tikal bei keinem anderen großen Tempel. Die Treppe ist 20 Meter breit und hat etwa neunzig Stufen. Ganz oben wartet dann eine Überraschung: Hinter dieser riesigen Fassade steckt nur ein winziger Raum. Der ganze Aufwand galt also nicht dem Innenraum. Es ging um die Wirkung, um Höhe und um die Bühne davor.

Lange dachte man, Tempel Fünf sei ein später Bau. Neuere Untersuchungen machen ihn älter: Er entstand wohl schon im siebten Jahrhundert und wäre damit der erste der großen Tempel, noch vor Tempel Eins und Zwei. Das ist bemerkenswert, denn es war die Zeit des Hiatus, in der Tikal angeblich am Boden lag. Eine besiegte Stadt baut normalerweise keine Pyramide von 57 Metern. Vielleicht war Tikal also nie so schwach, wie die fehlenden Inschriften vermuten lassen. Für wen der Tempel gebaut wurde, wissen wir nicht. Ein Königsgrab hat man bisher nicht gefunden.

Früher konnte man über eine sehr steile Holzleiter hinaufklettern. Wer es gemacht hat, erzählt noch heute davon. Inzwischen ist sie geschlossen, und ehrlich gesagt verpasst du wenig: Der beste Blick auf diesen Tempel ist genau hier unten, wo du stehst.`,
  achten: ['Die abgerundeten Ecken', 'Den Dachkamm, über 12 Meter hoch', 'Den winzigen Tempelraum im Vergleich zur ganzen Fassade'],
  weg: 'Geh an der Pyramide vorbei nach Süden und dann links (Osten) auf den Waldpfad zu Gruppe G, etwa 500 Meter.' },
{ id: 'g', titel: 'Gruppe G', unter: 'Palast der Rillen und Abschied',
  text: `Zum Schluss noch ein Ort, an dem viele vorbeilaufen. Gruppe G war ein Palast aus der späten klassischen Zeit. Im Erdgeschoss gab es 29 überwölbte Räume. Nach den senkrechten Rillen in den Wänden heißt er auch Palacio de las Acanaladuras, Palast der Rillen. Wer hier wohnte, gehörte zur Oberschicht, aber nicht unbedingt zur Königsfamilie. Er zeigt dir, dass Tikal mehr war als Tempel und Könige: eine Stadt mit Vierteln, reichen Familien und Nachbarn.

Such in den Räumen nach geritzten Bildern im Putz. In Tikal gibt es viele solcher Kritzeleien aus der Maya-Zeit: Figuren, Tempel, Tiere. Bitte nur schauen und nichts anfassen.

Von hier aus ging die Calzada Méndez weiter nach Südosten bis zu Tempel Sechs, dem Tempel der Inschriften. Er liegt gut einen Kilometer entfernt und gehört nicht zu dieser Runde. Wenn du dort noch hin möchtest, frag vorher das Parkpersonal, ob der Weg offen ist, und geh besser nicht allein.

Benannt ist die Straße nach Modesto Méndez. Er führte 1848 die erste offizielle Expedition hierher, zusammen mit Ambrosio Tut, der die Ruinen aus Erzählungen der Einheimischen kannte. Ganz vergessen war Tikal also nie. In den fünfziger Jahren begannen dann die großen Grabungen der Universität von Pennsylvania, und seit 1979 ist Tikal Welterbe der UNESCO, für seine Bauten und für seine Natur.

Denk noch einmal an die Ceiba vom Anfang. Wurzeln in der Unterwelt, Krone im Himmel. Du bist heute an Königsgräbern vorbeigegangen und hast über die Baumkronen geschaut. Im Grunde bist du einmal die ganze Welt der Maya hinauf- und hinuntergestiegen.

Folge jetzt dem Pfad nach Nordosten zurück zum Hauptweg. Danke fürs Mitgehen, und komm gut zurück.`,
  achten: ['Senkrechte Rillen in den Außenwänden', 'Alte Ritzzeichnungen im Putz', 'Rechtzeitig umkehren: Der Rückweg dauert etwa 20 bis 25 Minuten'],
  weg: 'Zurück über die Kreuzung mit der Calzada Méndez, dann den Pfad nach Nordosten bis zur Hauptstraße und rechts zum Eingang, etwa 1,1 km.' },
];
