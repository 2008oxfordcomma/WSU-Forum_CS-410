<?php 
    // Author: Dre Harm
    // Date: 11/24/26
    require __DIR__ . '/groupData.php';
    
    startSession();

    $userId = $_SESSION['user_id'] ?? 0;
    sendJson(['groups' => fetchGroups($pdo, $userId)]);
?>