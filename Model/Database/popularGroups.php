<?php
// Primary Author: Rachal Thornton
// Contributors: 
// Date Created: 12/01/26
// Date Last Updated: 12/01/26
// Description: Retrieve the groups from the DB in order of most users descending. 
//              Follows same pattern as groups.php and uses groupData.php

require __DIR__ . '/groupData.php';

startSession();
requireLogin();

# Get the 5 most popular groups
$stmt = $pdo->prepare(
    'SELECT g.group_id, g.group_name, COUNT(m.user_id) AS member_count
    FROM  `groups` g
    LEFT JOIN `user_groups` m ON m.group_id = g.group_id -- Left join to keep groups with 0 members
    WHERE g.group_type IS NOT NULL
    GROUP BY g.group_id, g.group_name
    ORDER BY member_count DESC, g.group_name ASC -- Member count ties broken alphabetically
    LIMIT 5');
$stmt->execute();

# Assign groups to array
$groups = [];
foreach ($stmt->fetchAll() as $row) {
    $groups[] = [
        'id' => (int) $row['group_id'],
        'name' => $row['group_name'],
        'memberCount' => (int) $row['member_count'],
    ];
}

# Send json of groups array
sendJson(['groups' => $groups]);
?>