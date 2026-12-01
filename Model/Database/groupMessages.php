<?php 
    // Author: Ethan Larson
    // Date: 11/30/26

    require __DIR__ . '/api.php';


   
    //reused from Dre's groupData.php
    function requireLogin() {
        if (empty($_SESSION['user_id'])){
            sendError('Please log in', 401);
        } 
        return (int) $_SESSION['user_id'];
    }
    
    startSession();
    requirePost();

     //TODO VERIFY IF USER IS IN GROUP!
    $userId = requireLogin();
    $data = readJsonBody();
    $requestGroupID = trim($data["groupId"] ?? '');

    //TODO JOIN USER TABLE AND REPLACE USERID
    $query = $pdo->prepare("SELECT * FROM posts WHERE group_id = ?");
    $query->execute([$requestGroupID]);
    $messages = $query->fetchAll();
    sendJson($messages);
?>