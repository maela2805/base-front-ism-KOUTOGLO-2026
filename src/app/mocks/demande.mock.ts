import { DemandeListeRVModel} from "../features/private/models/demande.model";

export const MOCK_DEMANDES:DemandeListeRVModel[] = [
    {
        id: 1,
        dateDemande: '2026-02-12',
        heure: '10:00', 
        statut: 'En attente',
        specialite: 'Cardiologie'
    },
    {
        id: 2,
        dateDemande: '2026-02-12',
        heure: '14:30', 
        statut: 'Acceptée',
        specialite: 'Ophtalmologie'
    },
    {
        id: 3,
        dateDemande: '2026-02-13',
        heure: '11:30',
        statut: 'Refusée',
        specialite: 'Généraliste'
    },
    {
        id: 4,
        dateDemande: '2026-02-13',
        heure: '11:30',
        statut: 'En attente',
        specialite: 'Généraliste'
    },
    {
        id: 5,
        dateDemande: '2026-02-13',
        heure: '11:30',
        statut: 'En attente',
        specialite: 'Généraliste'
    },
]