export type SpecialiteDemandeModel =
    | 'Cardiologie'
    | 'Ophtalmologie'
    | 'Généraliste'

export type StatutDemandeModel =
    | 'En attente'
    | 'Acceptée'
    | 'Refusée'

export interface DemandeListeRVModel{
    id: number;
    specialite : SpecialiteDemandeModel,
    dateDemande: string;
    statut: StatutDemandeModel;
    heure: string;
}
export interface DemandeRVFilterModel{
    size?: number;
    page?: number;
    specialite: SpecialiteDemandeModel|'';
    statut: StatutDemandeModel;
}
export interface DemandeListeResponse{
    data : DemandeListeRVModel[];
    totalPages:number;
    currentPages:number;
    totalItems: number;
    pages: number[];
    size: number;
}