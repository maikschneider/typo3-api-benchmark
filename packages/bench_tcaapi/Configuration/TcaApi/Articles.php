<?php

return [
    'general' => [
        'table' => 'tx_bench_article',
        'resourceName' => 'articles',
        'resourceType' => 'Article',
    ],
    'columns' => [
        'author' => ['embed' => ['columns' => ['name']]],
        'tags' => ['embed' => ['columns' => ['title']]],
        'categories' => ['embed' => true],
    ],
    'order' => [
        'default' => ['uid' => 'asc'],
    ],
    'cache' => [
        'enabled' => true,
    ],
];
