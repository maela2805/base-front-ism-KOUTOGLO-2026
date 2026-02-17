export interface PatientModel{
    id: number;
    name: string;
    telephone: string;
    adresse: string;
    antecedent: string;
    email: string;
    password: string;
}

export type PatientRequest = Omit<PatientModel, 'id'>;