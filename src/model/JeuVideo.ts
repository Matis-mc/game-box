import type { Genre } from "./enum/Genre";
import type { Completude } from "./enum/Completude";
import type { Condition } from "./enum/Condition";
import type { Langue } from "./enum/Langue";

export class JeuVideo{

    _id: number | null;
    titre: string;
    plateforme: string;
    langue: Langue;
    complet: Completude;
    condition: Condition;
    description: string;
    genre: Genre;
    deleted: boolean = false;
    sync: boolean = false; // Indique si le jeu a été synchronisé avec le serveur
    dateAjout: Date = new Date(); // Date d'ajout du jeu vidéo

    public constructor(id: number | null, titre: string, plateforme: string, langue: Langue, complet: Completude, condition: Condition, description: string, genre: Genre, dateAjout: Date = new Date(), sync: boolean = false) {
        this._id = id;
        this.titre = titre;
        this.plateforme = plateforme;
        this.langue = langue;
        this.complet = complet;
        this.condition = condition;
        this.description = description;
        this.genre = genre;
        this.dateAjout = dateAjout;
        this.sync = sync;
    }

    public get id(): number | null {
        return this._id;
    }

    public getTitre(): string {
        return this.titre;
    }

    public getPlateforme(): string {
        return this.plateforme;
    }

    public getLangue(): Langue {
        return this.langue;
    }

    public getComplet(): Completude {
        return this.complet;
    }

    public getCondition(): Condition {
        return this.condition;
    }

    public getDescription(): string {
        return this.description;
    }

    public setDeleted(deleted: boolean): void {
        this.deleted = deleted;
    }

    public isDeleted(): boolean {
        return this.deleted;
    }

    public getGenre(): Genre {
        return this.genre;
    }

    public getDateAjout(): Date {
        return this.dateAjout;
    }

    public isSync(): boolean {
        return this.sync;
    }

    public setSync(sync: boolean): void {
        this.sync = sync;
    }

}