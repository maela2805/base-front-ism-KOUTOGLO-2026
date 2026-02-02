export enum StatutDemandeModel{
    EN_ATTENTE = 'En attente',
    ACCEPTER = 'Acceptée',
    REFUSER =  'Refusée'
}
export enum SpecialiteDemandeModel{
    CARDIOLOGIE = 'Cardiologie',
    OPHTALMOLOGIE = 'Ophtalmologie',
    GENERALISTE =  'Généraliste'
}
export interface DemandeListeRVModel{
    id: number;
    specialite : SpecialiteDemandeModel,
    dateDemande: string;
    statut: StatutDemandeModel;
    heure: string;
}
