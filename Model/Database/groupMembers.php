<?php
// Dre Harm
// Date 12/02/26
// largely copied popularGroups.php

require __DIR__ . '/groupData.php';

startSession();
$userId = requireLogin();

$stmt = $pdo->prepare(
    'SELECT u.fname, u.lname, u.major
    FROM `user_groups` m
    JOIN `users` u ON u.user_id = m.user_id
    WHERE m.group_id = ?
    ORDER BY u.fname, u.lname');
$stmt->execute([(int) ($_GET['groupId'] ?? 0)]);

$members = [];
foreach ($stmt->fetchAll() as $row) {
    $members[] = [
        'name' => $row['fname'] . ' ' . $row['lname'],
        'major' => $row['major'],
    ];
}

sendJson(['members' => $members]);
?>