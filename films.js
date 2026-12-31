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
Hercules|Hércules|1997|W|ktams
Mulan||1998|W|ktams
Tarzan|Tarzán|1999|W|ktams
The Emperor's New Groove|El emperador y sus locuras|2000|W|kta
Lilo & Stitch||2002|W|ktam
Tangled|Enredados|2010|W|ktams
The Princess and the Frog|Tiana y el sapo|2009|W|kta
Frozen||2013|W|ktams
Moana|Vaiana|2016|W|ktams
Encanto||2021|W|ktams
Zootropolis|Zootrópolis|2016|W|ktam
Big Hero 6||2014|W|kta
Wreck-It Ralph|¡Rompe Ralph!|2012|W|kta
Toy Story||1995|W|ktams
A Bug's Life|Bichos, una aventura en miniatura|1998|W|ktams
Monsters, Inc.|Monstruos, S.A.|2001|W|ktams
Finding Nemo|Buscando a Nemo|2003|W|ktams
The Incredibles|Los Increíbles|2004|W|ktams
Cars||2006|W|ktams
Ratatouille||2007|W|ktams
WALL·E||2008|W|ktams
Up||2009|W|ktams
Brave||2012|W|ktam
Inside Out|Del revés|2015|W|ktams
Coco||2017|W|ktams
Soul||2020|W|ktam
Luca||2021|W|kta
Turning Red|Red|2022|W|kta
Elemental||2023|W|kta
Shrek||2001|W|ktams
Puss in Boots|El gato con botas|2011|W|ktams
Madagascar||2005|W|ktams
Kung Fu Panda||2008|W|ktams
How to Train Your Dragon|Cómo entrenar a tu dragón|2010|W|ktams
The Boss Baby|El bebé jefazo|2017|W|kta
Trolls||2016|W|kta
Bee Movie||2007|W|ta
Ice Age|Ice Age: La edad de hielo|2002|W|ktams
Despicable Me|Gru, mi villano favorito|2010|W|ktams
Minions|Los Minions|2015|W|ktams
Sing|¡Canta!|2016|W|kta
The Secret Life of Pets|Mascotas|2016|W|kta
The Super Mario Bros. Movie|Super Mario Bros.: La película|2023|W|ktams
A Minecraft Movie|Una película de Minecraft|2025|W|kta
KPop Demon Hunters|Las guerreras k-pop|2025|W|kta
The Lego Movie|La Lego película|2014|W|ktams
Sonic the Hedgehog|Sonic: La película|2020|W|kta
Hotel Transylvania|Hotel Transilvania|2012|W|kta
Cloudy with a Chance of Meatballs|Lluvia de albóndigas|2009|W|kta
Chicken Run|Chicken Run: Evasión en la granja|2000|W|ktams
Wallace & Gromit: The Curse of the Were-Rabbit|Wallace y Gromit: La maldición de las verduras|2005|U|ktams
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
Garfield|Garfield: La película|2004|W|ktams
Scooby-Doo||2002|W|ktams
The Smurfs|Los pitufos|2011|W|ktams
The Addams Family|La familia Addams|1991|W|ktams
Home Alone|Solo en casa|1990|W|ktams
Elf||2003|W|ktam
The Grinch|El Grinch|2000|W|ktams
The Polar Express|Polar Express|2004|W|ktams
The Nightmare Before Christmas|Pesadilla antes de Navidad|1993|W|ktams
The Muppet Christmas Carol|Los teleñecos en Cuentos de Navidad|1992|U|ktams
Nativity!||2009|U|ktam
Arthur Christmas|Arthur Christmas: Operación regalo|2011|U|kta
Klaus||2019|W|kta
Hook|Hook (El capitán Garfio)|1991|W|kams
Jumanji||1995|W|ktams
Night at the Museum|Noche en el museo|2006|W|ktams
The Parent Trap|Tú a Londres y yo a California|1998|W|ktams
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
Harry Potter and the Chamber of Secrets|Harry Potter y la cámara secreta|2002|W|ktams
Harry Potter and the Goblet of Fire|Harry Potter y el cáliz de fuego|2005|W|ktams
The Chronicles of Narnia|Las crónicas de Narnia|2005|W|ktams
Spider-Man||2002|W|ktams
Superman||1978|W|ktams
Batman||1989|W|ktams
Pirates of the Caribbean|Piratas del Caribe|2003|W|ktams
The Greatest Showman|El gran showman|2017|W|ktam
High School Musical||2006|W|ktam
Wicked||2024|W|ktams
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
Fantasia|Fantasía|1940|W|kams
The Sword in the Stone|Merlín el encantador|1963|W|kams
The Rescuers|Los rescatadores|1977|W|kams
The Fox and the Hound|Tod y Toby|1981|W|kams
Basil the Great Mouse Detective|Basil, el ratón superdetective|1986|W|kam
Oliver & Company|Oliver y su pandilla|1988|W|kam
A Goofy Movie|Goofy e hijo|1995|W|kam
Bolt||2008|W|kta
Chicken Little||2005|W|kta
Brother Bear|Hermano oso|2003|W|kta
Atlantis: The Lost Empire|Atlantis: El imperio perdido|2001|W|kta
Treasure Planet|El planeta del tesoro|2002|W|kta
Lightyear||2022|W|kta
Onward||2020|W|kta
Raya and the Last Dragon|Raya y el último dragón|2021|W|kta
Strange World|Mundo extraño|2022|W|kt
Wish|Wish: El poder de los deseos|2023|W|kt
The Wild Robot|Robot salvaje|2024|W|ktam
Toy Story 3||2010|W|ktams
Finding Dory|Buscando a Dory|2016|W|ktams
Monsters University|Monstruos University|2013|W|kta
Shrek the Third|Shrek Tercero|2007|W|ktam
Rio||2011|W|ktam
Robots||2005|W|kta
Rango||2011|W|ktam
Megamind||2010|W|kta
Monsters vs. Aliens|Monstruos contra alienígenas|2009|W|kta
Shark Tale|El espantatiburones|2004|W|ktam
Flushed Away|Ratónpolis|2006|W|kta
Over the Hedge|Vecinos invasores|2006|W|kta
Antz|Antz (Hormigaz)|1998|W|kam
The Prince of Egypt|El príncipe de Egipto|1998|W|ktams
The Road to El Dorado|La ruta hacia El Dorado|2000|W|kta
Spirit: Stallion of the Cimarron|Spirit: El corcel indomable|2002|W|kta
Anastasia||1997|W|ktams
The Land Before Time|En busca del valle encantado|1988|W|kam
An American Tail|Fievel y el nuevo mundo|1986|W|kms
All Dogs Go to Heaven|Todos los perros van al cielo|1989|W|kam
The Swan Princess|La princesa cisne|1994|W|kam
Rise of the Guardians|El origen de los guardianes|2012|W|kta
The Croods|Los Croods|2013|W|kta
Home|Home: Hogar, dulce hogar|2015|W|kta
The Bad Guys|Los tipos malos|2022|W|kt
Migration|Migración: Un viaje patas arriba|2023|W|kt
The Lorax|Lorax: En busca de la trúfula perdida|2012|W|kta
Epic|Epic: El mundo secreto|2013|W|kt
Gnomeo & Juliet|Gnomeo y Julieta|2011|W|kta
The Emoji Movie|Emoji: La película|2017|W|kta
Smallfoot||2018|W|kt
Storks|Cigüeñas|2016|W|kt
Hop||2011|W|kta
Alvin and the Chipmunks|Alvin y las ardillas|2007|W|ktam
The SpongeBob SquarePants Movie|Bob Esponja: La película|2004|W|kta
The Simpsons Movie|Los Simpson: La película|2007|W|ktams
Pokémon: Detective Pikachu||2019|W|kta
Space Jam: A New Legacy|Space Jam: Nuevas leyendas|2021|W|kt
Tom and Jerry|Tom y Jerry|2021|W|ktams
Christopher Robin||2018|W|kta
Winnie the Pooh||2011|W|ktams
Paddington 2||2017|W|ktam
Mary Poppins Returns|El regreso de Mary Poppins|2018|W|ktams
Pete's Dragon|Peter y el dragón|2016|W|kta
Oz the Great and Powerful|Oz, un mundo de fantasía|2013|W|ktam
The Nutcracker and the Four Realms|El cascanueces y los cuatro reinos|2018|W|kta
Bridge to Terabithia|Un puente hacia Terabithia|2007|W|kta
The Golden Compass|La brújula dorada|2007|W|tam
Eragon||2006|W|tam
Inkheart|Corazón de tinta|2008|W|tam
Hugo|La invención de Hugo|2011|W|tams
Flubber|Flubber y el profesor chiflado|1997|W|kam
George of the Jungle|George de la jungla|1997|W|kam
Jungle Cruise||2021|W|ktam
Around the World in 80 Days|La vuelta al mundo en 80 días|1956|W|ktams
20,000 Leagues Under the Sea|20.000 leguas de viaje submarino|1954|W|ktams
Journey to the Centre of the Earth|Viaje al centro de la Tierra|2008|W|ktams
Treasure Island|La isla del tesoro|1950|W|ktams
Swiss Family Robinson|Los robinsones de los mares del sur|1960|W|ms
The Three Musketeers|Los tres mosqueteros|1993|W|ktams
The Man in the Iron Mask|El hombre de la máscara de hierro|1998|W|tams
The Mask of Zorro|La máscara del Zorro|1998|W|tams
The Lone Ranger|El Llanero Solitario|2013|W|tams
King Arthur|El rey Arturo|2004|W|tams
Excalibur||1981|W|ms
Robin Hood: Prince of Thieves|Robin Hood, príncipe de los ladrones|1991|W|ams
Robin Hood: Men in Tights|Las locas, locas aventuras de Robin Hood|1993|W|ams
A Knight's Tale|Destino de caballero|2001|W|am
The Princess Bride|La princesa prometida|1987|W|ktams
Labyrinth|Dentro del laberinto|1986|W|tams
The Dark Crystal|Cristal oscuro|1982|W|ms
Willow||1988|W|tams
Ladyhawke|Lady Halcón|1985|W|ms
Conan the Barbarian|Conan, el bárbaro|1982|W|ams
Clash of the Titans|Furia de titanes|2010|W|tams
Highlander|Los inmortales|1986|W|ams
Dragonheart|Dragonheart (Corazón de dragón)|1996|W|am
Popeye||1980|W|ktams
The Flintstones|Los Picapiedra|1994|W|ktams
Dennis|Daniel el travieso|1993|W|kams
Richie Rich|Niño rico|1994|W|kam
Home Alone 2: Lost in New York|Solo en casa 2: Perdido en Nueva York|1992|W|ktams
Baby's Day Out|El peque se va de marcha|1994|W|kam
Jingle All the Way|Un padre en apuros|1996|W|kam
The Santa Clause|¡Vaya Santa Claus!|1994|W|kam
Miracle on 34th Street|Milagro en la ciudad|1994|W|kams
It's a Wonderful Life|¡Qué bello es vivir!|1946|W|ams
A Christmas Carol|Cuento de Navidad|2009|W|ktams
Scrooged|Los fantasmas atacan al jefe|1988|W|ms
Bad Santa||2003|W|am
Dr. Dolittle||1998|W|kams
The Nutty Professor|El profesor chiflado|1996|W|tams
Flipper||1996|W|kam
Lassie||1994|W|kams
Black Beauty|Belleza negra|1994|W|kams
Marley & Me|Una pareja de tres|2008|W|tam
Hachi: A Dog's Tale|Siempre a tu lado, Hachiko|2009|W|tams
Turner & Hooch|Socios y sabuesos|1989|W|ms
Seabiscuit|Seabiscuit: Más allá de la leyenda|2003|W|ms
War Horse|War Horse (Caballo de batalla)|2011|W|tams
The Horse Whisperer|El hombre que susurraba a los caballos|1998|W|ams
Gorillas in the Mist|Gorilas en la niebla|1988|W|ams
March of the Penguins|El viaje del emperador|2005|W|ktams
The Bear|El oso|1988|W|ms
Anaconda||1997|W|ams
Arachnophobia|Aracnofobia|1990|W|ams
The Fly|La mosca|1986|W|ams
Piranha|Piraña|1978|W|ams
The Meg|Megalodón|2018|W|tam
Deep Blue Sea||1999|W|am
Sharknado||2013|W|am
Snakes on a Plane|Serpientes en el avión|2006|W|am
Cocaine Bear|Oso vicioso|2023|W|a
Jurassic World||2015|W|ktams
The Lost World: Jurassic Park|El mundo perdido: Jurassic Park|1997|W|tams
One Million Years B.C.|Hace un millón de años|1966|W|ms
Quest for Fire|En busca del fuego|1981|W|ms
The Mummy|La momia|1999|W|tams
Tomb Raider|Lara Croft: Tomb Raider|2001|W|tams
National Treasure|La búsqueda|2004|W|tam
Indiana Jones and the Temple of Doom|Indiana Jones y el templo maldito|1984|W|tams
Romancing the Stone|Tras el corazón verde|1984|W|ms
The Blue Lagoon|El lago azul|1980|W|ams
The Beach|La playa|2000|W|am
The Blues Brothers 2000|Blues Brothers 2000 (El ritmo continúa)|1998|W|ms
Dracula|Drácula, de Bram Stoker|1992|W|tams
Frankenstein|El doctor Frankenstein|1931|W|tams
Young Frankenstein|El jovencito Frankenstein|1974|W|ams
The Invisible Man|El hombre invisible|1933|W|tams
The Wolfman|El hombre lobo|2010|W|tams
An American Werewolf in London|Un hombre lobo americano en Londres|1981|W|ams
Interview with the Vampire|Entrevista con el vampiro|1994|W|ams
Nosferatu||1922|W|ams
Dance of the Vampires|El baile de los vampiros|1967|W|ms
Van Helsing||2004|W|am
Sleepy Hollow||1999|W|tams
Sweeney Todd|Sweeney Todd: El barbero diabólico de la calle Fleet|2007|W|ams
The Witches of Eastwick|Las brujas de Eastwick|1987|W|ams
Practical Magic|Prácticamente magia|1998|W|ams
Hocus Pocus|El retorno de las brujas|1993|W|ktam
The Craft|Jóvenes y brujas|1996|W|am
Death Becomes Her|La muerte os sienta tan bien|1992|W|ams
The Omen|La profecía|1976|W|ams
Carrie||1976|W|ams
Rosemary's Baby|La semilla del diablo|1968|W|ams
The Amityville Horror|Terror en Amityville|1979|W|ams
Misery||1990|W|ams
The Texas Chain Saw Massacre|La matanza de Texas|1974|W|ams
Night of the Living Dead|La noche de los muertos vivientes|1968|W|ams
Dawn of the Dead|Amanecer de los muertos|2004|W|am
28 Days Later|28 días después|2002|W|am
Zombieland|Bienvenidos a Zombieland|2009|W|am
Final Destination|Destino final|2000|W|am
I Know What You Did Last Summer|Sé lo que hicisteis el último verano|1997|W|am
The Conjuring|Expediente Warren: The Conjuring|2013|W|am
Annabelle||2014|W|tam
The Nun|La monja|2018|W|am
Paranormal Activity||2007|W|am
Smile||2022|W|ta
The Purge|The Purge: La noche de las bestias|2013|W|am
Us|Nosotros|2019|W|am
Vertigo|Vértigo (De entre los muertos)|1958|W|ams
North by Northwest|Con la muerte en los talones|1959|W|ams
Dial M for Murder|Crimen perfecto|1954|W|ms
Strangers on a Train|Extraños en un tren|1951|W|ms
Death on the Nile|Muerte en el Nilo|1978|W|tams
Witness for the Prosecution|Testigo de cargo|1957|W|ms
12 Angry Men|12 hombres sin piedad|1957|W|ams
The Third Man|El tercer hombre|1949|W|ms
The Maltese Falcon|El halcón maltés|1941|W|ms
The Postman Always Rings Twice|El cartero siempre llama dos veces|1981|W|ams
Rebel Without a Cause|Rebelde sin causa|1955|W|ams
East of Eden|Al este del Edén|1955|W|ms
A Streetcar Named Desire|Un tranvía llamado Deseo|1951|W|ams
On the Waterfront|La ley del silencio|1954|W|ms
Cat on a Hot Tin Roof|La gata sobre el tejado de zinc|1958|W|ms
The Seven Year Itch|La tentación vive arriba|1955|W|ams
Gentlemen Prefer Blondes|Los caballeros las prefieren rubias|1953|W|ams
How to Marry a Millionaire|Cómo casarse con un millonario|1953|W|ms
Sabrina||1954|W|ms
The Apartment|El apartamento|1960|W|ms
Seven Brides for Seven Brothers|Siete novias para siete hermanos|1954|W|ms
An American in Paris|Un americano en París|1951|W|ms
The King and I|El rey y yo|1956|W|ms
Fiddler on the Roof|El violinista en el tejado|1971|W|ms
Oliver!|Oliver|1968|W|ams
Jesus Christ Superstar|Jesucristo Superstar|1973|W|ams
Hair||1979|W|ams
All That Jazz|All That Jazz (Empieza el espectáculo)|1979|W|ms
Little Shop of Horrors|La pequeña tienda de los horrores|1986|W|ams
Hairspray||2007|W|tam
Dreamgirls||2006|W|am
Burlesque||2010|W|am
Coyote Ugly|El bar Coyote|2000|W|am
Shall We Dance|¿Bailamos?|2004|W|ams
Strictly Ballroom|El amor está en el aire|1992|W|ms
Magic Mike||2012|W|am
8 Mile|8 millas|2002|W|am
School of Rock|Escuela de rock|2003|W|ktam
Yesterday||2019|W|ams
Yellow Submarine|El submarino amarillo|1968|W|ams
A Hard Day's Night|¡Qué noche la de aquel día!|1964|W|ms
Elvis||2022|W|tams
Whiplash||2014|W|am
The Artist||2011|W|ams
Modern Times|Tiempos modernos|1936|W|ams
The Great Dictator|El gran dictador|1940|W|ams
The Gold Rush|La quimera del oro|1925|W|ams
The Kid|El chico|1921|W|ams
Duck Soup|Sopa de ganso|1933|W|ms
A Night at the Opera|Una noche en la ópera|1935|W|ms
The Party|El guateque|1968|W|ms
The Pink Panther|La pantera rosa|1963|W|ktams
Metropolis|Metrópolis|1927|W|ams
Tarzan the Ape Man|Tarzán de los monos|1932|W|ms
Quo Vadis||1951|W|ms
The Robe|La túnica sagrada|1953|W|ms
Samson and Delilah|Sansón y Dalila|1949|W|ms
Noah|Noé|2014|W|tams
The Passion of the Christ|La Pasión de Cristo|2004|W|ams
Moby Dick||1956|W|tams
The Old Man and the Sea|El viejo y el mar|1958|W|tams
The Little Prince|El principito|2015|W|ktams
Gulliver's Travels|Los viajes de Gulliver|2010|W|ktams
Heidi||2015|W|ktams
Oliver Twist||2005|W|tams
Romeo + Juliet|Romeo y Julieta de William Shakespeare|1996|W|tams
Hamlet||1990|W|ams
Alexander|Alejandro Magno|2004|W|ams
Napoleon|Napoleón|2023|W|tams
Joan of Arc|Juana de Arco|1999|W|ams
Marie Antoinette|María Antonieta|2006|W|ams
Elizabeth||1998|W|ams
The Iron Lady|La dama de hierro|2011|W|ams
The Danish Girl|La chica danesa|2015|W|ams
The Theory of Everything|La teoría del todo|2014|W|ams
The Elephant Man|El hombre elefante|1980|W|ams
Shine||1996|W|ms
Patch Adams||1998|W|ams
Awakenings|Despertares|1990|W|ms
My Left Foot|Mi pie izquierdo|1989|W|ms
Freaks|La parada de los monstruos|1932|W|ms
The Piano|El piano|1993|W|ams
Chocolat||2000|W|ams
Like Water for Chocolate|Como agua para chocolate|1992|W|ms
Babette's Feast|El festín de Babette|1987|W|ms
Memoirs of a Geisha|Memorias de una geisha|2005|W|ams
Crouching Tiger, Hidden Dragon|Tigre y dragón|2000|W|ams
Enter the Dragon|Operación Dragón|1973|W|ams
Seven Samurai|Los siete samuráis|1954|W|ms
Drunken Master|El mono borracho en el ojo del tigre|1978|W|ms
The Karate Kid Part II|Karate Kid II: La historia continúa|1986|W|ams
Bloodsport|Contacto sangriento|1988|W|ms
Raging Bull|Toro salvaje|1980|W|ams
Creed|Creed: La leyenda de Rocky|2015|W|am
Cool Runnings|Elegidos para el triunfo|1993|W|ams
Escape to Victory|Evasión o victoria|1981|W|ms
Jerry Maguire||1996|W|ams
Tin Cup||1996|W|ms
Invictus||2009|W|ams
Rush||2013|W|ams
Le Mans '66||2019|W|ams
Days of Thunder|Días de trueno|1990|W|ams
Point Break|Le llaman Bodhi|1991|W|ams
Baywatch|Baywatch: Los vigilantes de la playa|2017|W|tams
Charlie's Angels|Los ángeles de Charlie|2000|W|tams
Mr. & Mrs. Smith|Sr. y Sra. Smith|2005|W|ams
True Lies|Mentiras arriesgadas|1994|W|ams
Total Recall|Desafío total|1990|W|ams
Commando||1985|W|ams
Last Action Hero|El último gran héroe|1993|W|ams
Lethal Weapon|Arma letal|1987|W|ams
Beverly Hills Cop|Superdetective en Hollywood|1984|W|ams
Dirty Harry|Harry el sucio|1971|W|ams
Bullitt||1968|W|ms
The French Connection|The French Connection. Contra el imperio de la droga|1971|W|ms
The Untouchables|Los intocables de Eliot Ness|1987|W|ams
Once Upon a Time in America|Érase una vez en América|1984|W|ms
Once Upon a Time in the West|Hasta que llegó su hora|1968|W|ms
Django Unchained|Django desencadenado|2012|W|ams
Inglourious Basterds|Malditos bastardos|2009|W|ams
The Hateful Eight|Los odiosos ocho|2015|W|am
Unforgiven|Sin perdón|1992|W|ams
Butch Cassidy and the Sundance Kid|Dos hombres y un destino|1969|W|ms
The Sting|El golpe|1973|W|ms
For a Few Dollars More|La muerte tenía un precio|1965|W|ms
Stagecoach|La diligencia|1939|W|ms
The Searchers|Centauros del desierto|1956|W|ms
Rio Bravo|Río Bravo|1959|W|ms
Little Big Man|Pequeño gran hombre|1970|W|ms
The Last of the Mohicans|El último mohicano|1992|W|ams
Wild Wild West||1999|W|am
Cowboys & Aliens||2011|W|am
The Guns of Navarone|Los cañones de Navarone|1961|W|ms
The Dirty Dozen|Doce del patíbulo|1967|W|ms
Where Eagles Dare|El desafío de las águilas|1968|W|ms
The Longest Day|El día más largo|1962|W|ms
Das Boot|El submarino|1981|W|ms
Pearl Harbor||2001|W|ams
Black Hawk Down|Black Hawk derribado|2001|W|am
Good Morning, Vietnam||1987|W|ams
Born on the Fourth of July|Nacido el cuatro de julio|1989|W|ms
An Officer and a Gentleman|Oficial y caballero|1982|W|ams
A Few Good Men|Algunos hombres buenos|1992|W|ams
Top Gun: Maverick||2022|W|tams
Airport|Aeropuerto|1970|W|ms
The Terminal|La terminal|2004|W|ams
Sully||2016|W|ams
Flight|El vuelo|2012|W|ams
Apollo 13||1995|W|ams
Armageddon||1998|W|ams
Deep Impact||1998|W|ams
Volcano||1997|W|ams
Dante's Peak|Un pueblo llamado Dante's Peak|1997|W|ams
Twister||1996|W|ams
The Perfect Storm|La tormenta perfecta|2000|W|ams
Waterworld||1995|W|ams
Mad Max|Mad Max, salvajes de autopista|1979|W|ams
Blade Runner||1982|W|ams
Tron||1982|W|ams
WarGames|Juegos de guerra|1983|W|ms
Short Circuit|Cortocircuito|1986|W|ams
Bicentennial Man|El hombre bicentenario|1999|W|ams
I, Robot|Yo, robot|2004|W|tams
A.I. Artificial Intelligence|A.I. Inteligencia Artificial|2001|W|ams
Minority Report||2002|W|ams
Ready Player One||2018|W|tam
Edge of Tomorrow|Al filo del mañana|2014|W|am
Arrival|La llegada|2016|W|ams
Signs|Señales|2002|W|ams
The War of the Worlds|La guerra de los mundos|1953|W|tams
Mars Attacks!|¡Mars Attacks!|1996|W|ams
Invasion of the Body Snatchers|La invasión de los ultracuerpos|1978|W|ms
Aliens|Aliens: El regreso|1986|W|ams
Stargate||1994|W|ams
Star Trek||2009|W|tams
Flash Gordon||1980|W|ms
The Time Machine|El tiempo en sus manos|1960|W|ms
12 Monkeys|12 monos|1995|W|ams
Donnie Darko||2001|W|am
Back to the Future Part II|Regreso al futuro II|1989|W|tams
Bill & Ted's Excellent Adventure|Las alucinantes aventuras de Bill y Ted|1989|W|am
Innerspace|El chip prodigioso|1987|W|ms
Fantastic Voyage|Viaje alucinante|1966|W|ms
Cocoon||1985|W|ms
The Shape of Water|La forma del agua|2017|W|ams
Splash|Un, dos, tres... Splash|1984|W|ms
Weird Science|La mujer explosiva|1985|W|ms
Mannequin|Maniquí|1987|W|ms
Teen Wolf|De pelo en pecho|1985|W|ms
The Breakfast Club|El club de los cinco|1985|W|ams
Ferris Bueller's Day Off|Todo en un día|1986|W|ams
Pretty in Pink|La chica de rosa|1986|W|ms
Cocktail||1988|W|ams
Working Girl|Armas de mujer|1988|W|ms
9 to 5|Cómo eliminar a su jefe|1980|W|ms
Trading Places|Entre pillos anda el juego|1983|W|ms
Coming to America|El príncipe de Zamunda|1988|W|ams
National Lampoon's Vacation|Las vacaciones de una chiflada familia americana|1983|W|ms
Overboard|Un mar de líos|1987|W|ms
Junior||1994|W|ams
Hot Shots!||1991|W|ams
Spaceballs|La loca historia de las galaxias|1987|W|ams
The Money Pit|Esta casa es una ruina|1986|W|ms
See No Evil, Hear No Evil|No me chilles, que no te veo|1989|W|ms
Weekend at Bernie's|Este muerto está muy vivo|1989|W|ams
The War of the Roses|La guerra de los Rose|1989|W|ams
When Harry Met Sally...|Cuando Harry encontró a Sally|1989|W|ams
Sleepless in Seattle|Algo para recordar|1993|W|ams
You've Got Mail|Tienes un e-mail|1998|W|ams
What Women Want|¿En qué piensan las mujeres?|2000|W|ams
City of Angels|City of Angels (Un ángel enamorado)|1998|W|ams
As Good as It Gets|Mejor... imposible|1997|W|ams
Father of the Bride|El padre de la novia|1991|W|ams
My Big Fat Greek Wedding|Mi gran boda griega|2002|W|ams
The Wedding Singer|El chico ideal|1998|W|am
Wedding Crashers|De boda en boda|2005|W|am
27 Dresses|27 vestidos|2008|W|am
How to Lose a Guy in 10 Days|Cómo perder a un chico en 10 días|2003|W|am
50 First Dates|50 primeras citas|2004|W|am
Miss Congeniality|Miss Agente Especial|2000|W|ams
Maid in Manhattan|Sucedió en Manhattan|2002|W|am
Eat Pray Love|Come reza ama|2010|W|ams
Sex and the City|Sexo en Nueva York|2008|W|ams
P.S. I Love You|Posdata: Te quiero|2007|W|am
A Walk to Remember|Un paseo para recordar|2002|W|am
Me Before You|Yo antes de ti|2016|W|am
The Fault in Our Stars|Bajo la misma estrella|2014|W|ta
The Time Traveler's Wife|Más allá del tiempo|2009|W|am
The Curious Case of Benjamin Button|El curioso caso de Benjamin Button|2008|W|ams
Eternal Sunshine of the Spotless Mind|¡Olvídate de mí!|2004|W|am
Lost in Translation||2003|W|ams
American Beauty||1999|W|ams
American Psycho||2000|W|am
The Usual Suspects|Sospechosos habituales|1995|W|ams
Memento||2000|W|am
Shutter Island||2010|W|am
The Prestige|El truco final (El prestigio)|2006|W|am
Now You See Me|Ahora me ves...|2013|W|tam
The Illusionist|El ilusionista|2006|W|am
Gone Girl|Perdida|2014|W|ams
The Girl with the Dragon Tattoo|Los hombres que no amaban a las mujeres|2009|W|ams
The Girl on the Train|La chica del tren|2016|W|ams
Panic Room|La habitación del pánico|2002|W|am
Phone Booth|Última llamada|2002|W|am
Hannibal||2001|W|ams
Red Dragon|El dragón rojo|2002|W|ams
Face/Off|Cara a cara|1997|W|ams
The Fugitive|El fugitivo|1993|W|ams
Heat||1995|W|ams
The Departed|Infiltrados|2006|W|ams
Gangs of New York||2002|W|ams
The Revenant|El renacido|2015|W|ams
Blood Diamond|Diamante de sangre|2006|W|ams
Leon|El profesional (Léon)|1994|W|ams
La Femme Nikita|Nikita, dura de matar|1990|W|ams
The Transporter|Transporter|2002|W|am
Taken|Venganza|2008|W|ams
The Bourne Identity|El caso Bourne|2002|W|ams
The Day of the Jackal|Chacal|1973|W|ms
You Only Live Twice|Solo se vive dos veces|1967|W|ms
Live and Let Die|Vive y deja morir|1973|W|ams
The Man with the Golden Gun|El hombre de la pistola de oro|1974|W|ams
The Spy Who Loved Me|La espía que me amó|1977|W|ams
Moonraker||1979|W|ms
Octopussy||1983|W|ams
A View to a Kill|Panorama para matar|1985|W|ms
Licence to Kill|007: Licencia para matar|1989|W|ams
Tomorrow Never Dies|El mañana nunca muere|1997|W|ams
Die Another Day|Muere otro día|2002|W|ams
No Time to Die|Sin tiempo para morir|2021|W|tams
Diamonds Are Forever|Diamantes para la eternidad|1971|W|ams
From Russia with Love|Desde Rusia con amor|1963|W|ams
Get Smart|Superagente 86 de película|2008|W|tams
Spy Kids||2001|W|kta
Kingsman: The Secret Service|Kingsman: Servicio secreto|2014|W|am
The Grand Budapest Hotel|El gran hotel Budapest|2014|W|ams
Birdman||2014|W|ams
12 Years a Slave|12 años de esclavitud|2013|W|ams
The Help|Criadas y señoras|2011|W|ams
The Color Purple|El color púrpura|1985|W|ams
Green Book||2018|W|ams
Mississippi Burning|Arde Mississippi|1988|W|ms
To Kill a Mockingbird|Matar a un ruiseñor|1962|W|ams
Steel Magnolias|Magnolias de acero|1989|W|ms
Fried Green Tomatoes|Tomates verdes fritos|1991|W|ams
Stand by Me|Cuenta conmigo|1986|W|ams
Good Will Hunting|El indomable Will Hunting|1997|W|ams
Scent of a Woman|Esencia de mujer|1992|W|ams
Dead Man Walking|Pena de muerte|1995|W|ams
Erin Brockovich||2000|W|ams
The Pursuit of Happyness|En busca de la felicidad|2006|W|tams
Into the Wild|Hacia rutas salvajes|2007|W|am
127 Hours|127 horas|2010|W|am
Everest||2015|W|ams
Cliffhanger|Máximo riesgo|1993|W|ams
Seven Years in Tibet|Siete años en el Tíbet|1997|W|ams
Alive|¡Viven!|1993|W|ams
The Mission|La misión|1986|W|ams
1492: Conquest of Paradise|1492: La conquista del paraíso|1992|W|ms
Dangerous Liaisons|Las amistades peligrosas|1988|W|ams
Indecent Proposal|Una proposición indecente|1993|W|ms
9½ Weeks|Nueve semanas y media|1986|W|ms
Ghost Rider|Ghost Rider (El motorista fantasma)|2007|W|am
Daredevil||2003|W|am
The Crow|El cuervo|1994|W|ams
Blade||1998|W|am
Doctor Strange|Doctor Strange (Doctor Extraño)|2016|W|tam
Black Widow|Viuda Negra|2021|W|tam
Shazam!|¡Shazam!|2019|W|kta
The Flash|Flash|2023|W|tam
Batman & Robin|Batman y Robin|1997|W|tams
Batman Returns|Batman vuelve|1992|W|tams
Superman II||1980|W|ams
Supergirl||1984|W|ams
Teenage Mutant Ninja Turtles|Tortugas Ninja|1990|W|ktam
Hellboy||2004|W|am
Dodgeball|Cuestión de pelotas|2004|W|am
Zoolander|Zoolander (Un descerebrado de moda)|2001|W|am
Tropic Thunder|Tropic Thunder: ¡Una guerra muy perra!|2008|W|am
Anchorman|El reportero: La leyenda de Ron Burgundy|2004|W|am
Napoleon Dynamite||2004|W|am
Superbad|Supersalidos|2007|W|am
The 40-Year-Old Virgin|Virgen a los 40|2005|W|am
Ted||2012|W|am
We're the Millers|Somos los Miller|2013|W|am
Bruce Almighty|Como Dios|2003|W|am
Liar Liar|Mentiroso compulsivo|1997|W|ams
White Chicks|Dos rubias de pelo en pecho|2004|W|am
Big Momma's House|Esta abuela es un peligro|2000|W|am
Click|Click (Perdiendo el control)|2006|W|am
Daddy Day Care|Papá canguro|2003|W|kam
Big Daddy|Un papá genial|1999|W|am
Cheaper by the Dozen|Doce en casa|2003|W|ktam
13 Going on 30|El sueño de mi vida|2004|W|am
17 Again|17 otra vez|2009|W|am
Easy A|Rumores y mentiras|2010|W|am
She's the Man|Ella es el chico|2006|W|am
Bring It On|A por todas|2000|W|am
The Kissing Booth|Mi primer beso|2018|W|ta
Everything Everywhere All at Once|Todo a la vez en todas partes|2022|W|am
Don't Look Up|No mires arriba|2021|W|tam
Glass Onion|Puñales por la espalda: El misterio de Glass Onion|2022|W|am
The Menu|El menú|2022|W|am
Triangle of Sadness|El triángulo de la tristeza|2022|W|am
The Substance|La sustancia|2024|W|am
Conclave|Cónclave|2024|W|ams
Anora||2024|W|am
Beetlejuice Beetlejuice|Bitelchús Bitelchús|2024|W|tams
Gladiator II||2024|W|tams
Inside Out 2|Del revés 2|2024|W|ktam
The Good Dinosaur|El viaje de Arlo|2015|W|kta
Step Up|Step Up (Bailando)|2006|W|am
`;
