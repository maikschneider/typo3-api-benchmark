<?php

return [
    'general' => [
        'table' => 'tx_bench_article',
        'resourceName' => 'articles-depth-3',
        'resourceType' => 'Article',
    ],
    'columns' => [
        'title' => ['groups' => ['list', 'show']],
        'teaser' => ['groups' => ['list', 'show']],
        'published' => ['groups' => ['list', 'show']],
        'reading_time' => ['groups' => ['list', 'show']],
        'author' => ['groups' => ['list', 'show'], 'embed' => ['depth' => 3, 'columns' => ['name', 'organization']]],
    ],
    'order' => [
        'default' => ['uid' => 'asc'],
    ],
    'cache' => [
        'enabled' => true,
    ],
];
