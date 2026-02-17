import { PatientModel } from "../core/models/patient.model";
import { User } from "../core/models/user.model";

export const MOCK_PATIENT : PatientModel[] = [
    {
        id: 1,
        name: "Mael Koutoglo",
        telephone: "+221 78 451 24 37",
        adresse: "Medina",
        antecedent: "Allergie",
        email: "mael@gmail.com",
        password: "mael123",
    },
    {
        id: 2,
        name: "Maela Koutoglo",
        telephone: "+221 77 451 24 37",
        adresse: "Fass",
        antecedent: "Allergie",
        email: "maela@gmail.com",
        password: "maela123",
    },
    {
        id: 3,
        name: "Manasse Koutoglo",
        telephone: "+221 76 451 24 37",
        adresse: "Almadis",
        antecedent: "Allergie",
        email: "manasse@gmail.com",
        password: "manasse123",
    },
    
]