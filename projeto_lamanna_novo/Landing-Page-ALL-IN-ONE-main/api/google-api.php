<?php
header('Content-Type: application/json');

// Chave API - mantida apenas no servidor
$apiKey = 'AIzaSyBBdNkcB7eVbuLk-6_w93c_fMx9G9mvxrs';

// Receber parâmetros da requisição
$action = $_GET['action'] ?? '';
$params = $_POST;

// Validação básica
if (empty($action)) {
    http_response_code(400);
    echo json_encode(['error' => 'Ação não especificada']);
    exit;
}

// Adicionar a chave API aos parâmetros
$params['key'] = $apiKey;

// Fazer a chamada para a API do Google
// Aqui você implementa a lógica específica baseada na action
try {
    // Exemplo de resposta (substitua pela implementação real)
    echo json_encode(['success' => true, 'action' => $action]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Erro ao processar requisição']);
}