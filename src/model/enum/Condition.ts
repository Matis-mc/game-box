export enum Condition {
    SOUS_BLISTER = 'Blister',
    COMME_NEUF = 'Neuf',
    BON_ETAT = 'Bon',
    MOYEN_ETAT = 'Moyen',
    MAUVAIS_ETAT = 'Mauvais'
}

export const ORDRE_CONDITION: Record<Condition, number> = {
    [Condition.SOUS_BLISTER]: 1,
    [Condition.COMME_NEUF]: 2,
    [Condition.BON_ETAT]: 3,
    [Condition.MOYEN_ETAT]: 4,
    [Condition.MAUVAIS_ETAT]: 5
}