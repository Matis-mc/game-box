import type { Genre } from "./enum/Genre";
import type { Completude } from "./enum/Completude";
import type { Condition } from "./enum/Condition";

export class JeuVideo{

    private _id: number;
    private titre: string;
    private plateforme: string;
    private langue: string;
    private complet: Completude;
    private condition: Condition;
    private description: string;
    private genre: Genre;
    private deleted: boolean = false;

    public constructor(id: number, titre: string, plateforme: string, langue: string, complet: Completude, condition: Condition, description: string, genre: Genre) {
        this._id = id;
        this.titre = titre;
        this.plateforme = plateforme;
        this.langue = langue;
        this.complet = complet;
        this.condition = condition;
        this.description = description;
        this.genre = genre;
    }

    public get id(): number {
        return this._id;
    }

    public getTitre(): string {
        return this.titre;
    }

    public getPlateforme(): string {
        return this.plateforme;
    }

    public getLangue(): string {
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

}