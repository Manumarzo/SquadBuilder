BEGIN TRANSACTION;
CREATE TABLE IF NOT EXISTS "personaggio" (
	"id"	INTEGER,
	"nome"	varchar(40),
	"descrizione"	TEXT,
	"categoria"	varchar(30),
	"valore"	int,
	"src"	TEXT,
	PRIMARY KEY("id" AUTOINCREMENT)
);
CREATE TABLE IF NOT EXISTS "utente" (
	"username"	TEXT,
	"email"	TEXT,
	"password"	TEXT,
	PRIMARY KEY("username")
);
CREATE TABLE IF NOT EXISTS "squadra" (
	"username"	TEXT,
	"id_personaggio"	INTEGER,
	PRIMARY KEY("username","id_personaggio"),
	FOREIGN KEY("id_personaggio") REFERENCES "personaggio"("id") ON DELETE CASCADE ON UPDATE CASCADE,
	FOREIGN KEY("username") REFERENCES "utente"("username") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "personaggio" VALUES (1,'Patata Guerriero','Un abile guerriero che ha sconfitto innumerevoli nemici e non teme nulla eccetto l''acqua bollente','attacco',10,'imgs/characters/p1.jpeg');
INSERT INTO "personaggio" VALUES (2,'Patata Ninja','Una vecchia patata con troppo tempo libero, si è data a un hobby particolare, quello dell''arte ninja','attacco',4,'imgs/characters/p2.jpeg');
INSERT INTO "personaggio" VALUES (3,'Patata Golem','E'' una patata un po'' troppo grande rispetto ai suoi coetanei così gli sono state date due sfere borchiate per spazzare via i suoi nemici','attacco',7,'imgs/characters/p3.jpeg');
INSERT INTO "personaggio" VALUES (4,'Patata Arciere','Un arciere infallibile a tal punto da colpirsi da solo quando era bambino ed essersi perso un pezzo di testa','supporto',7,'imgs/characters/p4.jpeg');
INSERT INTO "personaggio" VALUES (5,'Patata Mago','Una patata dalla folta barba bianca che ha sviluppato poteri magici per via di quanto tempo è vissuta','supporto',9,'imgs/characters/p5.jpeg');
INSERT INTO "personaggio" VALUES (6,'Patata Splendore','Una patata dalla pelle liscissima che para ogni colpo luccicando qua e là per il campo da battaglia, mettendo in mostra le sue abilità con la lancia','supporto',3,'imgs/characters/p6.jpeg');
INSERT INTO "utente" VALUES ('Manu','emanuele2003@gmail.com','$2a$10$nIxpR2oXAgdANM.ri2c3pe9UCdRbtMUfH/u6/3I15T5cO2oZK/F3K');
INSERT INTO "utente" VALUES ('Admin','admin@admin.com','$2a$10$XqdPof6NK3E68X1nEExFSOyXavW2EfxtIcUts4mTk/5CsvurGuJzy');
COMMIT;
