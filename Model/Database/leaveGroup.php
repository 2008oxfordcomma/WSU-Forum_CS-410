<?php 
    // Author: Dre Harm
    // Date: 12/01/26
    // almost exactly the same as joinGroup but gets rid of the user :)
    require __DIR__ . '/groupData.php';
    
    requirePost();
    startSession();
    $userId = requireLogin();
 
    $data = readJsonBody();
    $groupId = (int) ($data['groupId'] ?? 0);
 
    $stmt = $pdo->prepare('DELETE FROM user_groups WHERE user_id = ? AND group_id = ?');
    $stmt->execute([$userId, $groupId]);
 
    sendJson(['left' => true]);
?>