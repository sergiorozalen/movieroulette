// One film per line: English title (as released in the UK) | title in Spain (empty if it is the same) | year | where people know it | which ages know it
// Where: W everywhere, S Spain, U United Kingdom.
// Ages: k 6 to 11, t 12 to 17, a 18 to 34, m 35 to 54, s 55 and over. Use k only for films that are fine for children.
const FILMS=`
Snow White and the Seven Dwarfs|Blancanieves y los siete enanitos|1937|W|ktams
Pinocchio|Pinocho|1940|W|ktams
Dumbo||1941|W|ktams
Bambi||1942|W|ktams
Cinderella|La Cenicienta|1950|W|ktams
Alice in Wonderland|Alicia en el país de las maravillas|1951|W|ktams
Peter Pan||1953|W|ktams
Lady and the Tramp|La dama y el vagabundo|1955|W|ktams
Sleeping Beauty|La bella durmiente|1959|W|ktams
101 Dalmatians|101 dálmatas|1961|W|ktams
Mary Poppins||1964|W|ktams
The Sound of Music|Sonrisas y lágrimas|1965|W|kams
The Jungle Book|El libro de la selva|1967|W|ktams
The Aristocats|Los aristogatos|1970|W|ktams
Robin Hood||1973|W|ktams
The Wizard of Oz|El mago de Oz|1939|W|ktams
Chitty Chitty Bang Bang||1968|U|kams
Bedknobs and Broomsticks|La bruja novata|1971|SU|ms
Willy Wonka and the Chocolate Factory|Un mundo de fantasía|1971|U|ktams
Charlie and the Chocolate Factory|Charlie y la fábrica de chocolate|2005|W|ktams
Wonka||2023|W|ktams
The Little Mermaid|La sirenita|1989|W|ktams
Beauty and the Beast|La bella y la bestia|1991|W|ktams
Aladdin||1992|W|ktams
The Lion King|El rey león|1994|W|ktams
Pocahontas||1995|W|ktams
The Hunchback of Notre Dame|El jorobado de Notre Dame|1996|W|tams
Hercules|Hércules|1997|W|ktam
Mulan||1998|W|ktam
Tarzan|Tarzán|1999|W|ktams
The Emperor's New Groove|El emperador y sus locuras|2000|W|kta
Lilo & Stitch||2002|W|ktam
Tangled|Enredados|2010|W|ktam
The Princess and the Frog|Tiana y el sapo|2009|W|kta
Frozen||2013|W|ktams
Moana|Vaiana|2016|W|ktam
Encanto||2021|W|ktam
Zootropolis|Zootrópolis|2016|W|ktam
Big Hero 6||2014|W|kta
Wreck-It Ralph|¡Rompe Ralph!|2012|W|kta
Toy Story||1995|W|ktams
A Bug's Life|Bichos, una aventura en miniatura|1998|W|ktam
Monsters, Inc.|Monstruos, S.A.|2001|W|ktams
Finding Nemo|Buscando a Nemo|2003|W|ktams
The Incredibles|Los Increíbles|2004|W|ktam
Cars||2006|W|ktam
Ratatouille||2007|W|ktams
WALL·E||2008|W|ktam
Up||2009|W|ktams
Brave||2012|W|ktam
Inside Out|Del revés|2015|W|ktams
Coco||2017|W|ktams
Soul||2020|W|ktam
Luca||2021|W|kta
Turning Red|Red|2022|W|kta
Elemental||2023|W|kta
Shrek||2001|W|ktams
Puss in Boots|El gato con botas|2011|W|ktam
Madagascar||2005|W|ktam
Kung Fu Panda||2008|W|ktam
How to Train Your Dragon|Cómo entrenar a tu dragón|2010|W|ktam
The Boss Baby|El bebé jefazo|2017|W|kta
Trolls||2016|W|kta
Bee Movie||2007|W|ta
Ice Age|Ice Age: La edad de hielo|2002|W|ktams
Despicable Me|Gru, mi villano favorito|2010|W|ktams
Minions|Los Minions|2015|W|ktams
Sing|¡Canta!|2016|W|kta
The Secret Life of Pets|Mascotas|2016|W|kta
The Super Mario Bros. Movie|Super Mario Bros.: La película|2023|W|ktam
A Minecraft Movie|Una película de Minecraft|2025|W|kta
KPop Demon Hunters|Las guerreras k-pop|2025|W|kta
The Lego Movie|La Lego película|2014|W|ktam
Sonic the Hedgehog|Sonic: La película|2020|W|kta
Hotel Transylvania|Hotel Transilvania|2012|W|kta
Cloudy with a Chance of Meatballs|Lluvia de albóndigas|2009|W|kta
Chicken Run|Chicken Run: Evasión en la granja|2000|W|ktam
Wallace & Gromit: The Curse of the Were-Rabbit|Wallace & Gromit: La maldición de las verduras|2005|U|ktams
Shaun the Sheep Movie|La oveja Shaun|2015|SU|ktam
The Gruffalo|El Grúfalo|2009|U|ktam
The Snowman|El muñeco de nieve|1982|U|ktams
Paddington||2014|W|ktams
Peter Rabbit||2018|SU|ktam
Nanny McPhee|La niñera mágica|2005|SU|ktam
Matilda||1996|W|ktam
The Witches|La maldición de las brujas|1990|U|tams
The BFG|Mi amigo el gigante|2016|U|kta
Fantastic Mr. Fox|Fantástico Sr. Fox|2009|SU|ktam
Watership Down|Orejas largas|1978|U|ms
The Railway Children||1970|U|ms
Babe|Babe, el cerdito valiente|1995|W|kams
Stuart Little||1999|W|kam
Beethoven|Beethoven, uno más de la familia|1992|W|kams
Garfield|Garfield: La película|2004|W|ktam
Scooby-Doo||2002|W|ktam
The Smurfs|Los pitufos|2011|W|ktam
The Addams Family|La familia Addams|1991|W|ktams
Home Alone|Solo en casa|1990|W|ktams
Elf||2003|W|ktam
The Grinch|El Grinch|2000|W|ktams
The Polar Express|Polar Express|2004|W|ktam
The Nightmare Before Christmas|Pesadilla antes de Navidad|1993|W|ktam
The Muppet Christmas Carol|Los teleñecos en Cuentos de Navidad|1992|U|ktams
Nativity!||2009|U|ktam
Arthur Christmas|Arthur Christmas: Operación regalo|2011|U|kta
Klaus||2019|W|kta
Hook|Hook (El capitán Garfio)|1991|W|kams
Jumanji||1995|W|ktams
Night at the Museum|Noche en el museo|2006|W|ktam
The Parent Trap|Tú a Londres y yo a California|1998|W|ktam
Freaky Friday|Ponte en mi lugar|2003|W|ktam
Mrs. Doubtfire|Señora Doubtfire|1993|W|kams
Honey, I Shrunk the Kids|Cariño, he encogido a los niños|1989|W|kms
The NeverEnding Story|La historia interminable|1984|W|kms
E.T. the Extra-Terrestrial|E.T., el extraterrestre|1982|W|ktams
The Karate Kid|Karate Kid|1984|W|ktams
The Goonies|Los Goonies|1985|W|ktams
Back to the Future|Regreso al futuro|1985|W|ktams
Ghostbusters|Cazafantasmas|1984|W|ktams
Star Wars|La guerra de las galaxias|1977|W|ktams
The Empire Strikes Back|El imperio contraataca|1980|W|ktams
Return of the Jedi|El retorno del Jedi|1983|W|tams
Harry Potter and the Philosopher's Stone|Harry Potter y la piedra filosofal|2001|W|ktams
Harry Potter and the Chamber of Secrets|Harry Potter y la cámara secreta|2002|W|ktam
Harry Potter and the Goblet of Fire|Harry Potter y el cáliz de fuego|2005|W|ktam
The Chronicles of Narnia|Las crónicas de Narnia|2005|W|ktam
Spider-Man||2002|W|ktams
Superman||1978|W|ktams
Batman||1989|W|ktams
Pirates of the Caribbean|Piratas del Caribe|2003|W|ktams
The Greatest Showman|El gran showman|2017|W|ktam
High School Musical||2006|W|ktam
Wicked||2024|W|ktam
Barbie||2023|W|tams
Maleficent|Maléfica|2014|W|ktam
Cruella||2021|W|tam
Enchanted|Encantada: La historia de Giselle|2007|W|ktam
The Mask|La máscara|1994|W|tams
Casper||1995|W|kam
Space Jam||1996|W|ktam
Free Willy|¡Liberad a Willy!|1993|W|kams
Cats & Dogs|Como perros y gatos|2001|W|ka
Happy Feet|Happy Feet: Rompiendo el hielo|2006|W|kta
Spirited Away|El viaje de Chihiro|2001|W|tam
My Neighbour Totoro|Mi vecino Totoro|1988|W|ktam
Coraline|Los mundos de Coraline|2009|W|tam
Corpse Bride|La novia cadáver|2005|W|tam
Edward Scissorhands|Eduardo Manostijeras|1990|W|tams
Beetlejuice|Bitelchús|1988|W|tams
Diary of a Wimpy Kid|Diario de Greg|2010|SU|kta
Percy Jackson & the Lightning Thief|Percy Jackson y el ladrón del rayo|2010|W|ta
Tad, the Lost Explorer|Las aventuras de Tadeo Jones|2012|S|ktam
Mortadelo & Filemon: The Big Adventure|La gran aventura de Mortadelo y Filemón|2003|S|tams
Father There Is Only One|Padre no hay más que uno|2019|S|ktams
Zipi & Zape and the Marble Gang|Zipi y Zape y el club de la canica|2013|S|kta
Champions|Campeones|2018|S|ktams
Marcelino, Bread and Wine|Marcelino, pan y vino|1955|S|ms
Avatar||2009|W|tams
Titanic||1997|W|tams
Jurassic Park|Parque Jurásico|1993|W|tams
Jaws|Tiburón|1975|W|tams
Indiana Jones and the Last Crusade|Indiana Jones y la última cruzada|1989|W|tams
Raiders of the Lost Ark|En busca del arca perdida|1981|W|tams
King Kong||2005|W|tams
Godzilla||1998|W|tam
The Lord of the Rings|El señor de los anillos|2001|W|tams
The Hobbit|El hobbit|2012|W|tams
The Hunger Games|Los juegos del hambre|2012|W|tam
The Maze Runner|El corredor del laberinto|2014|W|ta
Divergent|Divergente|2014|W|ta
Twilight|Crepúsculo|2008|W|tam
Iron Man||2008|W|tams
The Avengers|Los Vengadores|2012|W|tam
Avengers: Endgame|Vengadores: Endgame|2019|W|tam
Black Panther||2018|W|tam
Ant-Man||2015|W|tam
Guardians of the Galaxy|Guardianes de la galaxia|2014|W|tam
Thor||2011|W|tam
Captain America|Capitán América|2011|W|tam
Hulk||2003|W|tams
Fantastic Four|Los 4 fantásticos|2005|W|tam
X-Men||2000|W|tam
Deadpool||2016|W|am
The Dark Knight|El caballero oscuro|2008|W|tam
Joker||2019|W|ams
Wonder Woman||2017|W|tam
Aquaman||2018|W|tam
Venom||2018|W|tam
Suicide Squad|Escuadrón Suicida|2016|W|ta
Catwoman||2004|W|am
Transformers||2007|W|tam
Men in Black||1997|W|tams
Independence Day||1996|W|ams
The Matrix|Matrix|1999|W|tams
Inception|Origen|2010|W|am
Interstellar||2014|W|tams
Gravity||2013|W|ams
The Martian|Marte|2015|W|ams
Dune||2021|W|tams
Oppenheimer||2023|W|tams
Top Gun||1986|W|tams
Mission: Impossible|Misión: Imposible|1996|W|tams
The Fast and the Furious|A todo gas|2001|W|tam
World War Z|Guerra Mundial Z|2013|W|am
I Am Legend|Soy leyenda|2007|W|ams
The Day After Tomorrow|El día de mañana|2004|W|tams
2012||2009|W|am
Planet of the Apes|El planeta de los simios|1968|W|tams
Alien|Alien, el octavo pasajero|1979|W|ams
Predator|Depredador|1987|W|ams
The Terminator|Terminator|1984|W|tams
RoboCop||1987|W|ams
Rambo: First Blood|Acorralado (Rambo)|1982|W|ams
Rocky||1976|W|tams
Die Hard|Jungla de cristal|1988|W|ams
Speed||1994|W|ams
Gladiator||2000|W|tams
Troy|Troya|2004|W|ams
300||2006|W|am
Braveheart||1995|W|ams
The Last Samurai|El último samurái|2003|W|ams
Dances with Wolves|Bailando con lobos|1990|W|ams
Cast Away|Náufrago|2000|W|ams
Forrest Gump||1994|W|tams
The Truman Show|El show de Truman|1998|W|tams
Life of Pi|La vida de Pi|2012|W|tams
Slumdog Millionaire||2008|W|ams
The Shawshank Redemption|Cadena perpetua|1994|W|ams
The Green Mile|La milla verde|1999|W|ams
Schindler's List|La lista de Schindler|1993|W|ams
Saving Private Ryan|Salvar al soldado Ryan|1998|W|ams
Life Is Beautiful|La vida es bella|1997|W|tams
The Boy in the Striped Pyjamas|El niño con el pijama de rayas|2008|W|tams
The Pianist|El pianista|2002|W|ams
The King's Speech|El discurso del rey|2010|W|ams
The Queen|La reina|2006|SU|ams
A Beautiful Mind|Una mente maravillosa|2001|W|ams
Catch Me If You Can|Atrápame si puedes|2002|W|ams
The Wolf of Wall Street|El lobo de Wall Street|2013|W|ams
The Great Gatsby|El gran Gatsby|2013|W|ams
Ocean's Eleven|Ocean's Eleven: Hagan juego|2001|W|ams
Pulp Fiction||1994|W|ams
Reservoir Dogs||1992|W|ams
Kill Bill||2003|W|ams
Fight Club|El club de la lucha|1999|W|ams
Trainspotting||1996|W|ams
The Silence of the Lambs|El silencio de los corderos|1991|W|ams
Se7en|Seven|1995|W|ams
The Sixth Sense|El sexto sentido|1999|W|ams
The Others|Los otros|2001|W|ams
Scream||1996|W|ams
It||2017|W|am
The Shining|El resplandor|1980|W|ams
The Exorcist|El exorcista|1973|W|ams
Psycho|Psicosis|1960|W|ams
The Birds|Los pájaros|1963|W|ms
Rear Window|La ventana indiscreta|1954|W|ms
Saw||2004|W|am
The Ring|The Ring (La señal)|2002|W|am
The Blair Witch Project|El proyecto de la bruja de Blair|1999|W|am
Child's Play|Muñeco diabólico|1988|W|ams
A Nightmare on Elm Street|Pesadilla en Elm Street|1984|W|ams
Friday the 13th|Viernes 13|1980|W|ams
Halloween|La noche de Halloween|1978|W|ams
Gremlins||1984|W|ams
Poltergeist||1982|W|ms
A Quiet Place|Un lugar tranquilo|2018|W|tam
Get Out|Déjame salir|2017|W|am
Bird Box|A ciegas|2018|W|am
M3GAN||2022|W|ta
Five Nights at Freddy's||2023|W|ta
Pretty Woman||1990|W|ams
Ghost||1990|W|ams
Dirty Dancing||1987|W|ams
Grease||1978|W|tams
Saturday Night Fever|Fiebre del sábado noche|1977|W|ams
Flashdance||1983|W|ms
Footloose||1984|W|ms
Fame|Fama|1980|W|ms
Mamma Mia!|¡Mamma Mia!|2008|W|tams
La La Land|La ciudad de las estrellas (La La Land)|2016|W|tams
Moulin Rouge!||2001|W|ams
Chicago||2002|W|ams
Cats||2019|W|ams
Les Misérables|Los miserables|2012|W|ams
The Phantom of the Opera|El fantasma de la ópera|2004|W|ams
Bohemian Rhapsody||2018|W|tams
Rocketman||2019|W|ams
A Star Is Born|Ha nacido una estrella|2018|W|tams
West Side Story||1961|W|ams
Singin' in the Rain|Cantando bajo la lluvia|1952|W|ms
My Fair Lady||1964|W|ms
Cabaret||1972|W|ms
The Rocky Horror Picture Show||1975|W|ams
The Blues Brothers|Granujas a todo ritmo|1980|W|ms
Billy Elliot|Billy Elliot (Quiero bailar)|2000|W|tams
The Full Monty||1997|W|ams
Bend It Like Beckham|Quiero ser como Beckham|2002|SU|am
Love Actually||2003|W|ams
Notting Hill||1999|W|ams
Four Weddings and a Funeral|Cuatro bodas y un funeral|1994|W|ms
Bridget Jones's Diary|El diario de Bridget Jones|2001|W|ams
The Holiday|The Holiday (Vacaciones)|2006|W|ams
About Time|Una cuestión de tiempo|2013|SU|am
Sense and Sensibility|Sentido y sensibilidad|1995|W|ams
Pride & Prejudice|Orgullo y prejuicio|2005|W|ams
Little Women|Mujercitas|2019|W|tams
Shakespeare in Love||1998|W|ams
The English Patient|El paciente inglés|1996|W|ms
Out of Africa|Memorias de África|1985|W|ms
The Bridges of Madison County|Los puentes de Madison|1995|W|ms
The Notebook|El diario de Noa|2004|W|am
Runaway Bride|Novia a la fuga|1999|W|ams
My Best Friend's Wedding|La boda de mi mejor amigo|1997|W|ams
Mean Girls|Chicas malas|2004|W|tam
Legally Blonde|Una rubia muy legal|2001|W|tam
The Devil Wears Prada|El diablo viste de Prada|2006|W|tams
The Princess Diaries|Princesa por sorpresa|2001|W|tam
Clueless|Clueless (Fuera de onda)|1995|W|am
10 Things I Hate About You|10 razones para odiarte|1999|W|am
Bridesmaids|La boda de mi mejor amiga|2011|W|am
The Hangover|Resacón en Las Vegas|2009|W|am
American Pie||1999|W|am
There's Something About Mary|Algo pasa con Mary|1998|W|am
Dumb and Dumber|Dos tontos muy tontos|1994|W|am
Ace Ventura: Pet Detective|Ace Ventura, un detective diferente|1994|W|am
Meet the Parents|Los padres de ella|2000|W|ams
Scary Movie||2000|W|am
Austin Powers|Austin Powers, misterioso agente internacional|1997|W|am
The Naked Gun|Agárralo como puedas|1988|W|ams
Airplane!|Aterriza como puedas|1980|W|ams
Police Academy|Loca academia de policía|1984|W|ms
Three Men and a Baby|Tres hombres y un bebé|1987|W|ms
Look Who's Talking|Mira quién habla|1989|W|ams
Twins|Los gemelos golpean dos veces|1988|W|ms
Kindergarten Cop|Poli de guardería|1990|W|ams
Big||1988|W|ams
Groundhog Day|Atrapado en el tiempo|1993|W|ams
Sister Act|Sister Act, una monja de cuidado|1992|W|tams
Mr. Bean's Holiday|Las vacaciones de Mr. Bean|2007|W|ktams
Johnny English||2003|W|tams
Borat||2006|W|am
Shaun of the Dead|Zombies Party|2004|SU|am
Hot Fuzz|Arma fatal|2007|U|am
The Inbetweeners Movie|Supercutres|2011|U|am
Withnail & I|Withnail y yo|1987|U|ms
Gregory's Girl||1981|U|ms
Kes||1969|U|ms
The Italian Job|Un trabajo en Italia|1969|U|ams
Zulu|Zulú|1964|U|ms
The Great Escape|La gran evasión|1963|W|ms
The Dam Busters||1955|U|s
Carry On Camping||1969|U|ms
Monty Python's Life of Brian|La vida de Brian|1979|W|ams
Monty Python and the Holy Grail|Los caballeros de la mesa cuadrada|1975|W|ams
A Fish Called Wanda|Un pez llamado Wanda|1988|W|ms
Chariots of Fire|Carros de fuego|1981|W|ms
Calendar Girls|Las chicas del calendario|2003|SU|ms
Brassed Off|Tocando el viento|1996|U|ms
Lock, Stock and Two Smoking Barrels|Lock & Stock|1998|U|ams
Snatch|Snatch: Cerdos y diamantes|2000|SU|am
Saltburn||2023|W|a
1917||2019|W|ams
Dunkirk|Dunkerque|2017|W|ams
Dr. No|Agente 007 contra el Dr. No|1962|W|ms
Goldfinger|James Bond contra Goldfinger|1964|W|ms
GoldenEye||1995|W|ams
Casino Royale||2006|W|ams
Skyfall||2012|W|tams
Sherlock Holmes||2009|W|tams
Murder on the Orient Express|Asesinato en el Orient Express|2017|W|tams
Knives Out|Puñales por la espalda|2019|W|tam
Parasite|Parásitos|2019|W|am
Amélie||2001|W|ams
The Fifth Element|El quinto elemento|1997|W|ams
Asterix & Obelix: Mission Cleopatra|Astérix y Obélix: Misión Cleopatra|2002|S|tams
Untouchable|Intocable|2011|W|ams
Cinema Paradiso||1988|W|ms
Il Postino|El cartero (y Pablo Neruda)|1994|W|ms
Casablanca||1942|W|ams
Gone with the Wind|Lo que el viento se llevó|1939|W|ams
Citizen Kane|Ciudadano Kane|1941|W|ms
Some Like It Hot|Con faldas y a lo loco|1959|W|ms
Breakfast at Tiffany's|Desayuno con diamantes|1961|W|ams
Roman Holiday|Vacaciones en Roma|1953|W|ms
Ben-Hur||1959|W|ams
The Ten Commandments|Los diez mandamientos|1956|W|ms
Spartacus|Espartaco|1960|W|ms
Cleopatra||1963|W|ms
Lawrence of Arabia|Lawrence de Arabia|1962|W|ms
Doctor Zhivago||1965|W|ms
The Bridge on the River Kwai|El puente sobre el río Kwai|1957|W|ms
The Good, the Bad and the Ugly|El bueno, el feo y el malo|1966|W|ams
A Fistful of Dollars|Por un puñado de dólares|1964|W|ms
The Magnificent Seven|Los siete magníficos|1960|W|ms
High Noon|Solo ante el peligro|1952|W|ms
2001: A Space Odyssey|2001: Una odisea del espacio|1968|W|ams
A Clockwork Orange|La naranja mecánica|1971|W|ams
The Godfather|El padrino|1972|W|ams
Scarface|El precio del poder|1983|W|ams
Goodfellas|Uno de los nuestros|1990|W|ams
Taxi Driver||1976|W|ams
One Flew Over the Cuckoo's Nest|Alguien voló sobre el nido del cuco|1975|W|ams
Kramer vs. Kramer|Kramer contra Kramer|1979|W|ms
Close Encounters of the Third Kind|Encuentros en la tercera fase|1977|W|ms
The Towering Inferno|El coloso en llamas|1974|W|ms
The Poseidon Adventure|La aventura del Poseidón|1972|W|ms
Apocalypse Now||1979|W|ams
Platoon||1986|W|ms
Full Metal Jacket|La chaqueta metálica|1987|W|ams
The Deer Hunter|El cazador|1978|W|ms
Papillon||1973|W|ms
Tootsie||1982|W|ms
Gandhi||1982|W|ams
Amadeus||1984|W|ams
The Name of the Rose|El nombre de la rosa|1986|W|ms
The Last Emperor|El último emperador|1987|W|ms
Dead Poets Society|El club de los poetas muertos|1989|W|ams
Rain Man||1988|W|ams
Driving Miss Daisy|Paseando a Miss Daisy|1989|W|ms
Fatal Attraction|Atracción fatal|1987|W|ms
Basic Instinct|Instinto básico|1992|W|ms
Thelma & Louise||1991|W|ams
The Bodyguard|El guardaespaldas|1992|W|ms
Philadelphia||1993|W|ms
Fifty Shades of Grey|Cincuenta sombras de Grey|2015|W|am
Black Swan|Cisne negro|2010|W|am
Brokeback Mountain|Brokeback Mountain (En terreno vedado)|2005|W|ams
Million Dollar Baby||2004|W|ams
The Da Vinci Code|El código Da Vinci|2006|W|ams
Ali G Indahouse|Ali G anda suelto|2002|U|am
Women on the Verge of a Nervous Breakdown|Mujeres al borde de un ataque de nervios|1988|S|ams
Volver||2006|SU|ams
All About My Mother|Todo sobre mi madre|1999|S|ams
Tie Me Up! Tie Me Down!|¡Átame!|1989|S|ms
The Skin I Live In|La piel que habito|2011|S|ams
Pain and Glory|Dolor y gloria|2019|S|ams
Spanish Affair|Ocho apellidos vascos|2014|S|tams
The Day of the Beast|El día de la bestia|1995|S|ams
Torrente, the Dumb Arm of the Law|Torrente, el brazo tonto de la ley|1998|S|ams
Perfect Strangers|Perfectos desconocidos|2017|S|ams
The Orphanage|El orfanato|2007|S|ams
The Impossible|Lo imposible|2012|W|ams
Society of the Snow|La sociedad de la nieve|2023|W|tams
Pan's Labyrinth|El laberinto del fauno|2006|W|ams
[REC]||2007|S|am
Open Your Eyes|Abre los ojos|1997|S|am
Thesis|Tesis|1996|S|am
The Sea Inside|Mar adentro|2004|S|ams
Take My Eyes|Te doy mis ojos|2003|S|ams
Mondays in the Sun|Los lunes al sol|2002|S|ams
Butterfly's Tongue|La lengua de las mariposas|1999|S|ams
Belle Époque||1992|S|ms
Dawn Breaks, Which Is No Small Thing|Amanece, que no es poco|1989|S|ams
The Holy Innocents|Los santos inocentes|1984|S|ms
Welcome Mr. Marshall!|Bienvenido, Mister Marshall|1953|S|ms
The Executioner|El verdugo|1963|S|ms
Placido|Plácido|1961|S|s
The Great Family|La gran familia|1962|S|ms
The National Shotgun|La escopeta nacional|1978|S|ms
The Heifer|La vaquilla|1985|S|ms
Cell 211|Celda 211|2009|S|ams
Marshland|La isla mínima|2014|S|ams
Buried|Buried (Enterrado)|2010|S|am
The Platform|El hoyo|2019|S|am
Three Steps Above Heaven|Tres metros sobre el cielo|2010|S|am
The Bar|El bar|2017|S|am
The Other Side of the Bed|El otro lado de la cama|2002|S|am
Seven Virgins|7 vírgenes|2005|S|am
The 7th Day|El 7º día|2004|S|ms
Robot Dreams||2023|S|tam
Wolfgang|Wolfgang (Extraordinario)|2025|S|tams
The 47|El 47|2024|S|tams
Undercover|La infiltrada|2024|S|ams
`;
