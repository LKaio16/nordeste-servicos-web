import api from './api';

export const getAllOrdensServico = async (searchTerm = '', page = 0, size = 20, extraParams = {}) => {
    try {
        // Usa o endpoint e o parâmetro de busca definidos na API
        const response = await api.get('/api/ordens-servico', {
            params: { 
                searchTerm: searchTerm || null,
                page: page,
                size: size,
                ...extraParams
            },
        });
        return response.data;
    } catch (error) {
        console.error("Erro ao buscar Ordens de Serviço:", error.response?.data || error.message);
        throw error.response?.data || new Error("Não foi possível carregar as Ordens de Serviço.");
    }
};

export const getOrdensServicoPage = async (searchTerm = '', page = 0, size = 20, extraParams = {}) => {
    try {
        const response = await api.get('/api/ordens-servico/paged', {
            params: {
                searchTerm: searchTerm || null,
                page,
                size,
                ...extraParams
            }
        });
        return response.data;
    } catch (error) {
        console.error("Erro ao buscar página de Ordens de Serviço:", error.response?.data || error.message);
        throw error.response?.data || new Error("Não foi possível carregar a listagem paginada de Ordens de Serviço.");
    }
};

export const getOrdemServicoById = async (id) => {
    try {
        const response = await api.get(`/api/ordens-servico/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Erro ao buscar Ordem de Serviço ${id}:`, error.response?.data || error.message);
        throw error.response?.data || new Error("Não foi possível carregar os detalhes da Ordem de Serviço.");
    }
};

export const getFotosByOsId = async (osId) => {
    try {
        const response = await api.get(`/api/ordens-servico/${osId}/fotos`);
        return response.data;
    } catch (error) {
        // Um erro 404 aqui pode ser normal se não houver fotos, então não logamos como erro crítico
        if (error.response && error.response.status !== 404) {
            console.error(`Erro ao buscar fotos para a OS ${osId}:`, error.response?.data || error.message);
        }
        return []; // Retorna um array vazio em caso de erro ou se não encontrar
    }
};

export const getAssinaturaByOsId = async (osId) => {
    try {
        const response = await api.get(`/api/ordens-servico/${osId}/assinatura`);
        return response.data;
    } catch (error) {
        // Um erro 404 aqui é esperado se não houver assinatura
        if (error.response && error.response.status !== 404) {
            console.error(`Erro ao buscar assinatura para a OS ${osId}:`, error.response?.data || error.message);
        }
        return null; // Retorna null em caso de erro ou se não encontrar
    }
};

export const updateOrdemServico = async (id, osData) => {
    try {
        const response = await api.put(`/api/ordens-servico/${id}`, osData);
        return response.data;
    } catch (error) {
        console.error(`Erro ao atualizar Ordem de Serviço ${id}:`, error.response?.data || error.message);
        throw error.response?.data || new Error("Não foi possível atualizar a Ordem de Serviço.");
    }
};

export const createOrdemServico = async (osData) => {
    try {
        const response = await api.post('/api/ordens-servico', osData);
        return response.data;
    } catch (error) {
        console.error('Erro ao criar Ordem de Serviço:', error.response?.data || error.message);
        throw error.response?.data || new Error("Não foi possível criar a Ordem de Serviço.");
    }
};

export const downloadOsPdf = async (id) => {
    try {
        const response = await api.get(`/api/ordens-servico/${id}/pdf`, {
            responseType: 'blob', // Importante para lidar com arquivos
        });
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = url;
        const numeroOS = response.headers['content-disposition']?.split('filename=')[1]?.replace(/"/g, '') || `os_${id}.pdf`;
        link.setAttribute('download', numeroOS);
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(url);
    } catch (error) {
        console.error("Erro ao baixar PDF da OS:", error);
        throw new Error(error.message || "Não foi possível baixar o PDF da Ordem de Serviço.");
    }
};

export const deleteOrdemServico = async (id) => {
    try {
        const response = await api.delete(`/api/ordens-servico/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Erro ao excluir Ordem de Serviço ${id}:`, error.response?.data || error.message);
        throw error.response?.data || new Error("Não foi possível excluir a Ordem de Serviço.");
    }
};

export const uploadFoto = async (osId, payload) => {
    try {
        const response = await api.post(`/api/ordens-servico/${osId}/fotos`, payload);
        return response.data;
    } catch (error) {
        console.error(`Erro ao enviar foto para a OS ${osId}:`, error.response?.data || error.message);
        const msg = error.response?.data?.message || error.response?.data || error.message;
        throw new Error(typeof msg === 'string' ? msg : 'Não foi possível enviar a foto.');
    }
};

export const deleteFoto = async (osId, fotoId) => {
    try {
        const response = await api.delete(`/api/ordens-servico/${osId}/fotos/${fotoId}`);
        return response.data;
    } catch (error) {
        console.error(`Erro ao excluir foto ${fotoId} da OS ${osId}:`, error.response?.data || error.message);
        throw error.response?.data || new Error("Não foi possível excluir a foto.");
    }
}; 

// Registro de Tempo (edição apenas no web)
export const getRegistrosTempoByOsId = async (osId) => {
    try {
        const response = await api.get(`/api/ordens-servico/${osId}/registros-tempo`);
        return response.data;
    } catch (error) {
        // 404 pode acontecer se ainda não houver registros
        if (error.response?.status === 404) return [];
        console.error(`Erro ao buscar registros de tempo da OS ${osId}:`, error.response?.data || error.message);
        throw error.response?.data || new Error("Não foi possível carregar os registros de tempo da OS.");
    }
};

export const iniciarRegistroTempo = async (osId, tecnicoId) => {
    try {
        const response = await api.post(`/api/ordens-servico/${osId}/registros-tempo/iniciar`, {
            tecnicoId
        });
        return response.data;
    } catch (error) {
        console.error(`Erro ao iniciar registro de tempo (OS ${osId} / tecnico ${tecnicoId}):`, error.response?.data || error.message);
        throw error.response?.data || new Error("Não foi possível iniciar o registro de tempo.");
    }
};

// horaTermino deve ser string ISO-8601 "YYYY-MM-DDTHH:mm:ss"
export const finalizarRegistroTempo = async (osId, registroId, horaTermino) => {
    try {
        const body = horaTermino ? { horaTermino } : {};
        const response = await api.put(`/api/ordens-servico/${osId}/registros-tempo/${registroId}/finalizar`, body);
        return response.data;
    } catch (error) {
        console.error(`Erro ao finalizar/editar registro de tempo ${registroId} (OS ${osId}):`, error.response?.data || error.message);
        throw error.response?.data || new Error("Não foi possível finalizar/editar o registro de tempo.");
    }
};

export const deleteRegistroTempo = async (osId, registroId) => {
    try {
        await api.delete(`/api/ordens-servico/${osId}/registros-tempo/${registroId}`);
    } catch (error) {
        console.error(`Erro ao excluir registro de tempo ${registroId} (OS ${osId}):`, error.response?.data || error.message);
        throw error.response?.data || new Error("Não foi possível excluir o registro de tempo.");
    }
};

/** Lista OS com lembrete pós-fechamento ativo (ordenadas por data alvo). */
export const getLembretesAtivos = async () => {
    try {
        const response = await api.get('/api/ordens-servico/lembretes');
        return response.data;
    } catch (error) {
        console.error('Erro ao listar lembretes:', error.response?.data || error.message);
        throw error.response?.data || new Error('Não foi possível carregar os lembretes.');
    }
};

/**
 * @param {string|number} id
 * @param {{ ativo: boolean, diasAposFechamento?: number }} payload
 */
export const patchOrdemServicoLembrete = async (id, { ativo, diasAposFechamento }) => {
    try {
        const body = { ativo };
        if (ativo) {
            body.diasAposFechamento = diasAposFechamento;
        }
        const response = await api.patch(`/api/ordens-servico/${id}/lembrete`, body);
        return response.data;
    } catch (error) {
        console.error(`Erro ao atualizar lembrete da OS ${id}:`, error.response?.data || error.message);
        const msg = error.response?.data?.message || error.message;
        throw new Error(typeof msg === 'string' ? msg : 'Não foi possível atualizar o lembrete.');
    }
};