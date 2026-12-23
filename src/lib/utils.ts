// Funções utilitárias compartilhadas da aplicação.
export function cn(...classes: Array<string | undefined | null | false>): string {
    return classes.filter(Boolean).join(" ");
}
