<?php

header("Content-Type: application/json");

// Path to JSON file in project root
$file = __DIR__ . "/../event.json";

// Read incoming JSON
$input = json_decode(file_get_contents("php://input"), true);

if (!$input) {
    http_response_code(400);
    echo json_encode(["error" => "Invalid JSON"]);
    exit;
}

// Load existing events
if (file_exists($file)) {
    $data = json_decode(file_get_contents($file), true);
    if (!is_array($data)) {
        $data = [];
    }
} else {
    $data = [];
}

// Ensure ID exists
if (!isset($input["id"])) {
    $input["id"] = uniqid();
}

// Add event
$data[] = $input;

// Write back to file
file_put_contents(
    $file,
    json_encode($data, JSON_PRETTY_PRINT)
);

// Response
echo json_encode([
    "message" => "Event saved",
    "event" => $input
]);