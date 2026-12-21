export enum Console {

    PS1 = 'PS1',
    PS2 = 'PS2',
    PS3 = 'PS3',
    PS4 = 'PS4',
    PS5 = 'PS5',
    PSP = 'PSP',
    PSVITA = 'PSVITA',

    XBOX = 'Xbox',
    XBOX360 = 'Xbox 360',
    XBOXONE = 'Xbox One',
    XBOXSERIESX = 'Xbox Series X',

    NINTENDO64 = 'Nintendo 64',
    GAMECUBE = 'GameCube',
    WII = 'Wii',
    WIIU = 'Wii U',
    SWITCH = 'Switch',

    GAMEBOY = 'Game Boy',
    GAMEBOYCOLOR = 'Game Boy Color',
    GAMEBOYADVANCE = 'Game Boy Advance',
    NINTENDODS = 'Nintendo DS',
    NINTENDODSXL = 'Nintendo DS XL',
    NINTENDON3DS = 'Nintendo 3DS',
    NINTENDON3DSXL = 'Nintendo 3DS XL',

    SEGAGENESIS = 'Sega Genesis',
    SEGAMASTER_SYSTEM = 'Sega Master System',
    SEGASATURN = 'Sega Saturn',
    SEGADREAMCAST = 'Sega Dreamcast',

    PC = 'PC',

}

// Le namespace associe une couleur à chaque valeur de l'enum.
// eslint-disable-next-line @typescript-eslint/no-namespace
export namespace Console {
    const labelsByValue: Partial<Record<Console, string>> = {
        [Console.PS1]: 'PlayStation 1',
        [Console.PS2]: 'PlayStation 2',
        [Console.PS3]: 'PlayStation 3',
        [Console.PS4]: 'PlayStation 4',
        [Console.PS5]: 'PlayStation 5',
        [Console.PSP]: 'PlayStation Portable',
        [Console.PSVITA]: 'PlayStation Vita',
    }

    const colorByPlatform: Record<Console, string> = {
        [Console.PS1]: 'var(--color-platform-playstation)',
        [Console.PS2]: 'var(--color-platform-playstation)',
        [Console.PS3]: 'var(--color-platform-playstation)',
        [Console.PS4]: 'var(--color-platform-playstation)',
        [Console.PS5]: 'var(--color-platform-playstation)',
        [Console.PSP]: 'var(--color-platform-playstation)',
        [Console.PSVITA]: 'var(--color-platform-playstation)',
        [Console.XBOX]: 'var(--color-platform-xbox)',
        [Console.XBOX360]: 'var(--color-platform-xbox)',
        [Console.XBOXONE]: 'var(--color-platform-xbox)',
        [Console.XBOXSERIESX]: 'var(--color-platform-xbox)',
        [Console.NINTENDO64]: 'var(--color-platform-nintendo)',
        [Console.GAMECUBE]: 'var(--color-platform-nintendo)',
        [Console.WII]: 'var(--color-platform-nintendo)',
        [Console.WIIU]: 'var(--color-platform-nintendo)',
        [Console.SWITCH]: 'var(--color-platform-nintendo)',
        [Console.GAMEBOY]: 'var(--color-platform-nintendo)',
        [Console.GAMEBOYCOLOR]: 'var(--color-platform-nintendo)',
        [Console.GAMEBOYADVANCE]: 'var(--color-platform-nintendo)',
        [Console.NINTENDODS]: 'var(--color-platform-nintendo)',
        [Console.NINTENDODSXL]: 'var(--color-platform-nintendo)',
        [Console.NINTENDON3DS]: 'var(--color-platform-nintendo)',
        [Console.NINTENDON3DSXL]: 'var(--color-platform-nintendo)',
        [Console.SEGAGENESIS]: 'var(--color-platform-sega)',
        [Console.SEGAMASTER_SYSTEM]: 'var(--color-platform-sega)',
        [Console.SEGASATURN]: 'var(--color-platform-sega)',
        [Console.SEGADREAMCAST]: 'var(--color-platform-sega)',
        [Console.PC]: 'var(--color-platform-pc)',
    }

    export function labelFor(platform: string): string {
        const value = Console[platform as keyof typeof Console]
        if (typeof value !== 'string') {
            return platform
        }

        return labelsByValue[value as Console] ?? value
    }

    export function colorFor(platform: string): string {
        return colorByPlatform[platform as Console] ?? 'var(--surface-niveau-2)'
    }
}