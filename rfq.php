<?php
declare(strict_types=1);

// Offline example only. No email, file uploads or customer records.
function quoteLine(string $language, int $quantity): array
{
    if (!in_array($language, ['en', 'fa', 'ar', 'ckb'], true)) {
        throw new InvalidArgumentException('Unsupported language');
    }
    if ($quantity < 1 || $quantity > 99999) {
        throw new InvalidArgumentException('Quantity outside the example range');
    }
    return [
        'language' => $language,
        'standard' => 'ASTM A106 Gr. B',
        'outside_diameter_mm' => 60.3,
        'wall_mm' => 3.91,
        'quantity' => $quantity,
    ];
}

if (PHP_SAPI === 'cli') {
    echo json_encode(quoteLine('fa', 23), JSON_PRETTY_PRINT | JSON_THROW_ON_ERROR), PHP_EOL;
}
