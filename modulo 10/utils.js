export const formatarData = (data) => {
    return new Intl.DateTimeFormat('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    }).format(new Date(data));
};

export const calcularTempo = (entrada) => {
    const tempoMs = new Date() - new Date(entrada);
    const minutos = Math.floor(tempoMs / 60000);
    return minutos;
};