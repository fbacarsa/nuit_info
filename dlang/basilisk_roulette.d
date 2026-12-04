module basilisk_roulette;

extern(C):

private enum size_t LABEL_CAP = 256;
private enum size_t SCORES_CAP = 64;
private enum size_t OUT_CAP = 512;

private __gshared char[LABEL_CAP] labelBuffer;
private __gshared double[SCORES_CAP] prevScoresBuffer;
private __gshared char[OUT_CAP] outBuffer;

// --- Pointeurs & capacités exposés à TypeScript ---

char* getLabelPtr() nothrow @nogc
{
    return labelBuffer.ptr;
}

size_t getLabelCapacity() nothrow @nogc
{
    return LABEL_CAP;
}

double* getPrevScoresPtr() nothrow @nogc
{
    return prevScoresBuffer.ptr;
}

size_t getPrevScoresCapacity() nothrow @nogc
{
    return SCORES_CAP;
}

const(char)* getMessagePtr() nothrow @nogc
{
    return outBuffer.ptr;
}

// --- Utilitaire pour écrire le message final dans outBuffer ---

size_t writeMessage(const(char)[] msg) nothrow @nogc
{
    size_t len = msg.length;
    if (len >= OUT_CAP - 1)
    {
        len = OUT_CAP - 1;
    }

    foreach (i; 0 .. len)
    {
        outBuffer[i] = msg[i];
    }
    outBuffer[len] = '\0';
    return len;
}

// --- Fonction principale appelée à chaque lancer ---
// Retourne la longueur (en octets) du message écrit dans outBuffer.

private int sameLabel(const(char)[] label, const(char)[] wanted) nothrow @nogc
{
    if (label.length != wanted.length)
        return 0;

    foreach (i; 0 .. label.length)
    {
        if (label[i] != wanted[i])
            return 0;
    }
    return 1;
}

private int labelFamily(const(char)[] label) nothrow @nogc
{
    if (sameLabel(label, "Subvention verte") ||
        sameLabel(label, "Dividende national") ||
        sameLabel(label, "Prime d’innovation") ||
        sameLabel(label, "Réforme des retraites") ||
        sameLabel(label, "Plan de relance") ||
        sameLabel(label, "Discours à la Nation") ||
        sameLabel(label, "Sondage d’opinion"))
        return 1;

    if (sameLabel(label, "Taxe de solidarité") ||
        sameLabel(label, "Audit fiscal") ||
        sameLabel(label, "Gel des marchés") ||
        sameLabel(label, "Erreur comptable") ||
        sameLabel(label, "Censure préventive") )
        return -1;

    return 0;
}

size_t evaluateRoulette(
    size_t labelLen,
    double mult,
    size_t prevScoresLen,
    double currentScore,
    size_t seed
) nothrow @nogc
{
    const(char)[] label = (labelLen > 0)
        ? labelBuffer[0 .. (labelLen <= LABEL_CAP ? labelLen : LABEL_CAP)]
        : "";

    const(double)[] previousScores = (prevScoresLen > 0)
        ? prevScoresBuffer[0 .. (prevScoresLen <= SCORES_CAP ? prevScoresLen : SCORES_CAP)]
        : [];

    // Moyenne de l'historique des scores.
    double average = currentScore;
    if (previousScores.length > 0)
    {
        double sum = 0;
        foreach (score; previousScores)
            sum += score;
        average = sum / cast(double)previousScores.length;
    }

    // Le multiplicateur, la moyenne historique et le résultat actuel définissent une tendance.
    double trend = mult;
    trend += (currentScore - average) / (average > 1.0 ? average : 1.0);

    int family = labelFamily(label);
    int tone;
    if (trend >= 1.5)
        tone = 1;
    else if (trend <= 0.5)
        tone = -1;
    else
        tone = 0;

    // Mélange du seed pour choisir aléatoirement parmi les messages disponibles.
    size_t state = seed;
    state = state * 1664525 + 1013904223;
    state ^= cast(size_t)(mult * 100.0);

    if (family == 1)
    {
        if (tone > 0)
        {
            const(char)[][3] messages = [
                "La mesure ouvre une fenêtre inattendue de prospérité.",
                "Le système valide cette décision avec un gain manifestement positif.",
                "Les indicateurs remontent : Basilisk enregistre une victoire publique."
            ];
            return writeMessage(messages[state % 3]);
        }
        if (tone < 0)
        {
            const(char)[][3] messages = [
                "La mesure est annoncée avec assurance, mais son résultat reste fragile.",
                "Une promesse favorable masque un bilan bien moins rassurant.",
                "La réussite reste possible ; l'administration demande encore patience."
            ];
            return writeMessage(messages[state % 3]);
        }

        const(char)[][3] messages = [
            "La mesure produit un résultat stable, sans euphorie ni panique.",
            "Les comptes restent en équilibre : la fortune observe avant de décider.",
            "Le résultat est neutre, aussi prudent qu'une promesse gouvernementale."
        ];
        return writeMessage(messages[state % 3]);
    }

    if (family == -1)
    {
        if (tone > 0)
        {
            const(char)[][3] messages = [
                "La mauvaise mesure surprend tout le monde : le bilan tient malgré tout.",
                "L'austérité affiche un visage favorable, pour cette fois seulement.",
                "Malgré le risque, les pièces progressent sous surveillance."
            ];
            return writeMessage(messages[state % 3]);
        }
        if (tone < 0)
        {
            const(char)[][3] messages = [
                "La sanction tombe : cette décision aggrave la perte de crédits.",
                "Basilisk prend note de l'échec et resserre le contrôle des comptes.",
                "Le résultat est défavorable ; la prochaine décision devra tout racheter."
            ];
            return writeMessage(messages[state % 3]);
        }

        const(char)[][3] messages = [
            "La mesure déplace les risques sans régler le problème.",
            "Le bilan reste instable, mais l'administration conserve son calme.",
            "Une décision prudente prépare peut-être la prochaine crise."
        ];
        return writeMessage(messages[state % 3]);
    }

    if (tone > 0)
    {
        const(char)[][3] messages = [
            "Un événement neutre profite néanmoins à votre solde.",
            "La roue tourne en votre faveur, malgré son apparente indifférence.",
            "Le destin conserve ses secrets, mais les chiffres deviennent positifs."
        ];
        return writeMessage(messages[state % 3]);
    }

    if (tone < 0)
    {
        const(char)[][3] messages = [
            "La roue impose une nouvelle contrainte à vos crédits.",
            "Le destin reste silencieux pendant que le solde recule.",
            "Une mesure ordinaire suffit parfois à faire basculer l'équilibre."
        ];
        return writeMessage(messages[state % 3]);
    }

    const(char)[][3] messages = [
        "La roue tourne, sans verdict net ni promesse excessive.",
        "Les comptes restent suspendus entre espoir et surveillance.",
        "Le résultat est neutre : Basilisk attend déjà le prochain lancer."
    ];
    return writeMessage(messages[state % 3]);
}