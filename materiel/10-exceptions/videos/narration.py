"""Texte des deux videos, segment par segment.

Le texte est a la fois la narration et les sous-titres : ce que l'on entend
est ce que l'on lit. `SPOKEN` remplace les identifiants Java par une graphie
que la synthese vocale francaise prononce a peu pres comme une personne.
"""

import re

SEQUENCE = {
    "a01": "Dans cette vidéo, vous apprenez à lire un diagramme de séquence. "
    "Il montre quelles fonctions s'appellent, et dans quel ordre.",
    "a02": "Voici le programme du fil rouge. "
    "La fonction main appelle readGrade, qui lit une note au clavier.",
    "a03": "Le diagramme a une colonne par fonction en cours. "
    "Java, c'est ce qui lance votre programme.",
    "a04": "Puis main, readGrade, et Double.parseDouble, "
    "qui transforme un texte en nombre.",
    "a05": "Le temps s'écoule de haut en bas.",
    "a06": "Java appelle main. "
    "Un appel, c'est une flèche pleine, avec ses arguments.",
    "a07": "À la ligne 7, main appelle readGrade, avec la question à afficher.",
    "a08": "La personne tape 4.5. "
    "readGrade appelle parseDouble avec ce texte.",
    "a09": "parseDouble rend le nombre 4.5. "
    "Une valeur rendue, c'est une flèche pointillée, "
    "qui revient vers la fonction qui a fait l'appel.",
    "a10": "readGrade rend à son tour 4.5 à main, "
    "qui affiche la note, puis la fin du programme.",
    "a11": "main se termine, et le programme aussi.",
    "a12": "Retenez deux flèches : pleine pour un appel, "
    "pointillée pour une valeur rendue.",
    "a13": "Mettez la vidéo sur pause. Si la personne tape abc, "
    "que peut rendre parseDouble ? "
    "Dessinez la suite, puis regardez la vidéo sur les exceptions.",
}

EXCEPTIONS = {
    "b01": "Dans cette vidéo, vous suivez une exception, "
    "de l'endroit où elle naît jusqu'à celui où elle s'arrête.",
    "b02": "C'est le même programme, mais cette fois, la personne tape abc.",
    "b03": "Le texte abc n'est pas un nombre. parseDouble ne peut rien rendre : "
    "il lance une NumberFormatException.",
    "b04": "Une exception remonte vers la fonction qui a fait l'appel. "
    "On la dessine en pointillés rouges, terminés par une croix.",
    "b05": "readGrade ne fait rien pour l'arrêter. Elle remonte donc à main.",
    "b06": "La ligne 8 n'est jamais exécutée.",
    "b07": "main ne fait rien non plus. L'exception arrive à Java, "
    "qui affiche la trace, et arrête le programme.",
    "b08": "La trace raconte ce même chemin. "
    "Sa première ligne donne le type de l'exception, puis son message.",
    "b09": "Les lignes java.base sont à l'intérieur de Java : sautez-les.",
    "b10": "Les deux dernières sont votre code : readGrade, à la ligne 3, "
    "appelée par main, à la ligne 7.",
    "b11": "Pour que le programme continue, on entoure l'appel d'un try, "
    "et on écrit, dans le catch, quoi faire.",
    "b12": "Rejouons abc. L'exception naît au même endroit, "
    "et remonte jusqu'à main.",
    "b13": "Mais cette fois, l'appel était dans le try. "
    "Le catch rattrape l'exception : la remontée s'arrête là.",
    "b14": "main exécute le catch, puis continue après lui. "
    "Le programme affiche Fin du programme, sans trace.",
    "b15": "À retenir : une exception remonte les appels "
    "jusqu'au premier catch qui la nomme. "
    "Sans catch, Java arrête le programme.",
    "b16": "Mettez la vidéo sur pause. Avec ce programme, "
    "qu'affiche la console si la personne tape 4.5 ? "
    "Vérifiez votre réponse dans le support.",
}

VIDEOS = {"sequence": SEQUENCE, "exceptions": EXCEPTIONS}

# Graphie pour la synthese vocale, appliquee mot entier. Chaque graphie a ete
# verifiee en faisant transcrire la voix par Whisper : "mene" et "rid grede"
# sont bien compris comme `main` et `readGrade`.
SPOKEN = [
    ("Double.parseDouble", "double point parse double"),
    ("NumberFormatException", "nombeure format exception"),
    ("parseDouble", "parse double"),
    ("readGrade", "rid gréde"),
    ("java.base", "java point base"),
    ("main", "mène"),
    ("try", "traï"),
    ("catch", "katch"),
    ("4.5", "quatre point cinq"),
    ("abc", "a, b, c,"),
]


def spoken(text):
    for written, said in SPOKEN:
        text = re.sub(rf"(?<![\w.]){re.escape(written)}(?![\w])", said, text)
    return text
